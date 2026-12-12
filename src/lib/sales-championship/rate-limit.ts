import "server-only";

import { createHmac } from "node:crypto";
import { getSalesDatabase } from "@/lib/sales-championship/db";

type RateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
};

function getRateLimitSecret(): string {
  const secret = process.env.SALES_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("Rate-limit signing secret is unavailable.");
  }

  return secret;
}

function hashRateLimitKey(scope: string, identifier: string): string {
  return createHmac("sha256", getRateLimitSecret())
    .update(`${scope}:${identifier}`)
    .digest("hex");
}

export function getSalesClientIp(request: Request): string {
  // Prefer proxy-provided headers. Do not trust arbitrary forwarded-for
  // values supplied directly by the browser.
  const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  const candidate = vercelForwarded || realIp;

  if (!candidate) {
    return "unknown";
  }

  const ip = candidate.split(",")[0].trim();

  if (
    ip.length > 64 ||
    !/^[0-9a-fA-F:.]+$/.test(ip)
  ) {
    return "unknown";
  }

  return ip;
}

export async function checkSalesRateLimit(
  scope: string,
  identifier: string,
  limit: number,
  windowSeconds: number
): Promise<RateLimitResult> {
  if (
    !scope ||
    !identifier ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    !Number.isInteger(windowSeconds) ||
    windowSeconds < 1
  ) {
    throw new Error("Invalid rate-limit configuration.");
  }

  const keyHash = hashRateLimitKey(scope, identifier);
  const sql = getSalesDatabase();

  const rows = await sql`
    INSERT INTO sales_championship_rate_limits (
      key_hash,
      window_started_at,
      request_count,
      expires_at
    )
    VALUES (
      ${keyHash},
      NOW(),
      1,
      NOW() + (${windowSeconds} * INTERVAL '1 second')
    )
    ON CONFLICT (key_hash)
    DO UPDATE SET
      request_count = CASE
        WHEN sales_championship_rate_limits.expires_at <= NOW()
          THEN 1
        ELSE sales_championship_rate_limits.request_count + 1
      END,
      window_started_at = CASE
        WHEN sales_championship_rate_limits.expires_at <= NOW()
          THEN NOW()
        ELSE sales_championship_rate_limits.window_started_at
      END,
      expires_at = CASE
        WHEN sales_championship_rate_limits.expires_at <= NOW()
          THEN NOW() + (${windowSeconds} * INTERVAL '1 second')
        ELSE sales_championship_rate_limits.expires_at
      END
    RETURNING
      request_count,
      GREATEST(
        1,
        CEIL(EXTRACT(EPOCH FROM (expires_at - NOW())))
      )::integer AS retry_after_seconds
  `;

  const result = rows as unknown as Array<{
    request_count: number;
    retry_after_seconds: number;
  }>;

  if (!result[0]) {
    throw new Error("Rate-limit database operation returned no result.");
  }

  // Gradually remove expired keys without requiring a separate scheduler.
  await sql`
    WITH expired AS (
      SELECT key_hash
      FROM sales_championship_rate_limits
      WHERE expires_at < NOW()
      LIMIT 100
    )
    DELETE FROM sales_championship_rate_limits
    WHERE key_hash IN (SELECT key_hash FROM expired)
  `;

  return {
    allowed: result[0].request_count <= limit,
    retryAfterSeconds: result[0].retry_after_seconds,
  };
}