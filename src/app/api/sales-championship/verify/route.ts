import { NextRequest, NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { getSalesDatabase } from "@/lib/sales-championship/db";
import { isAllowedSalesOrigin } from "@/lib/sales-championship/security";
import {
  checkSalesRateLimit,
  getSalesClientIp,
} from "@/lib/sales-championship/rate-limit";

export async function POST(request: NextRequest) {
  if (!isAllowedSalesOrigin(request)) {
    return NextResponse.json(
      { error: "Request origin is not permitted." },
      { status: 403 }
    );
  }

  try {
    const ip = getSalesClientIp(request);
    const ipLimit = await checkSalesRateLimit(
      "verify-ip",
      ip,
      20,
      60 * 60
    );

    if (!ipLimit.allowed) {
      return NextResponse.json(
        { error: "Too many verification attempts. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(ipLimit.retryAfterSeconds) },
        }
      );
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "A valid JSON request is required." },
        { status: 400 }
      );
    }

    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid verification request." },
        { status: 400 }
      );
    }

    const input = body as Record<string, unknown>;
    const token =
      typeof input.token === "string" ? input.token.trim() : "";

    if (!/^[a-f0-9]{64}$/i.test(token)) {
      return NextResponse.json(
        { error: "This verification link is invalid or has expired." },
        { status: 400 }
      );
    }

    const tokenHash = createHash("sha256").update(token).digest("hex");
    const sql = getSalesDatabase();

    // Public email verification can activate only associate accounts.
    // The manager account is provisioned separately.
    const result = await sql`
      WITH candidate AS MATERIALIZED (
        SELECT
          t.id AS token_id,
          t.user_id
        FROM sales_championship_tokens AS t
        INNER JOIN sales_championship_users AS u
          ON u.id = t.user_id
        WHERE t.token_hash = ${tokenHash}
          AND t.purpose = 'email_verification'
          AND t.used_at IS NULL
          AND t.expires_at > NOW()
          AND u.role = 'associate'
          AND u.email_verified_at IS NULL
          AND u.status = 'pending'
        FOR UPDATE OF t, u
      ),
      updated_user AS (
        UPDATE sales_championship_users AS u
        SET
          email_verified_at = NOW(),
          status = 'pending',
          updated_at = NOW()
        FROM candidate AS c
        WHERE u.id = c.user_id
        RETURNING u.id, u.status
      ),
      consumed_token AS (
        UPDATE sales_championship_tokens AS t
        SET used_at = NOW()
        FROM candidate AS c
        WHERE t.id = c.token_id
        RETURNING t.id
      )
      SELECT u.id, u.status
      FROM updated_user AS u
      WHERE (SELECT COUNT(*) FROM consumed_token) = 1
    `;

    const rows = result as unknown as Array<{
      id: string;
      status: string;
    }>;

    if (!rows[0]) {
      return NextResponse.json(
        {
          error:
            "This verification link is invalid, expired, or has already been used.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "Your email has been verified. Your account is awaiting manager approval.",
      accountStatus: rows[0].status,
    });
  } catch (error) {
    const dbError = error as { code?: string };

    console.error("Sales Championship email verification failed:", {
      name: error instanceof Error ? error.name : "UnknownError",
      code: dbError?.code || "Unavailable",
    });

    return NextResponse.json(
      {
        error:
          "Email verification could not be completed. Please try again later.",
      },
      { status: 500 }
    );
  }
}