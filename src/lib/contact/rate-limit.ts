import "server-only";

import { createHmac } from "node:crypto";
import { neon } from "@neondatabase/serverless";

type RateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
};

let databaseClient: ReturnType<typeof neon> | undefined;

function getDatabase() {
  if (!databaseClient) {
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
      throw new Error("Contact rate-limit database is unavailable.");
    }

    databaseClient = neon(connectionString);
  }

  return databaseClient;
}

function getSecret(): string {
  const secret = process.env.CONTACT_RATE_LIMIT_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("Contact rate-limit signing secret is unavailable.");
  }

  return secret;
}

function getClientIp(request: Request): string {
  const candidate =
    request.headers.get("x-vercel-forwarded-for") ||
    request.headers.get("x-real-ip");

  if (!candidate) {
    throw new Error("Contact client IP is unavailable.");
  }

  const ip = candidate.split(",")[0].trim();

  if (ip.length > 64 || !/^[0-9a-fA-F:.]+$/.test(ip)) {
    throw new Error("Contact client IP is invalid.");
  }

  return ip;
}

export async function checkContactRateLimit(
  request: Request,
  limit = 5,
  windowSeconds = 900
): Promise<RateLimitResult> {
  if (
    !Number.isInteger(limit) ||
    limit < 1 ||
    !Number.isInteger(windowSeconds) ||
    windowSeconds < 1
  ) {
    throw new Error("Invalid contact rate-limit configuration.");
  }

  const identifier = getClientIp(request);

  const keyHash = createHmac("sha256", getSecret())
    .update(`contact-enquiry:${identifier}`)
    .digest("hex");

  const sql = getDatabase();

  const rows = await sql`
    INSERT INTO contact_rate_limits (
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
        WHEN contact_rate_limits.expires_at <= NOW()
          THEN 1
        ELSE contact_rate_limits.request_count + 1
      END,
      window_started_at = CASE
        WHEN contact_rate_limits.expires_at <= NOW()
          THEN NOW()
        ELSE contact_rate_limits.window_started_at
      END,
      expires_at = CASE
        WHEN contact_rate_limits.expires_at <= NOW()
          THEN NOW() + (${windowSeconds} * INTERVAL '1 second')
        ELSE contact_rate_limits.expires_at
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
    throw new Error("Contact rate-limit operation returned no result.");
  }

  // Remove a small batch of expired records during normal traffic.
  await sql`
    DELETE FROM contact_rate_limits
    WHERE key_hash IN (
      SELECT key_hash
      FROM contact_rate_limits
      WHERE expires_at < NOW()
      LIMIT 100
    )
  `;

  return {
    allowed: Number(result[0].request_count) <= limit,
    retryAfterSeconds: Number(result[0].retry_after_seconds),
  };
}
