import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getSalesDatabase } from "@/lib/sales-championship/db";
import { createSalesSession } from "@/lib/sales-championship/session";
import { isAllowedSalesOrigin } from "@/lib/sales-championship/security";
import {
  checkSalesRateLimit,
  getSalesClientIp,
} from "@/lib/sales-championship/rate-limit";

type LoginUser = {
  id: string;
  email: string;
  password_hash: string;
  role: "manager" | "associate";
  status: "pending" | "active" | "rejected" | "disabled";
  associate_id: string | null;
  email_verified_at: string | null;
  associate_active: boolean | null;
};

function rateLimitResponse(retryAfterSeconds: number) {
  return NextResponse.json(
    { error: "Too many sign-in attempts. Please try again later." },
    {
      status: 429,
      headers: {
        "Retry-After": String(retryAfterSeconds),
      },
    }
  );
}

export async function POST(request: NextRequest) {
  let stage = "origin_validation";

  try {
    if (!isAllowedSalesOrigin(request)) {
      return NextResponse.json(
        { error: "Request origin not allowed." },
        { status: 403 }
      );
    }

    stage = "ip_rate_limit";
    const ip = getSalesClientIp(request);
    const ipLimit = await checkSalesRateLimit(
      "login-ip",
      ip,
      10,
      15 * 60
    );

    if (!ipLimit.allowed) {
      return rateLimitResponse(ipLimit.retryAfterSeconds);
    }

    stage = "request_body";
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    const input = body as Record<string, unknown>;

    const email =
      typeof input.email === "string"
        ? input.email.trim().toLowerCase()
        : "";

    const password =
      typeof input.password === "string"
        ? input.password
        : "";

    if (
      !email ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !password ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 400 }
      );
    }

    stage = "email_rate_limit";
    const emailLimit = await checkSalesRateLimit(
      "login-email",
      email,
      5,
      15 * 60
    );

    if (!emailLimit.allowed) {
      return rateLimitResponse(emailLimit.retryAfterSeconds);
    }

    stage = "user_lookup";
    const sql = getSalesDatabase();

    const result = await sql`
      SELECT
        users.id,
        users.email,
        users.password_hash,
        users.role,
        users.status,
        users.associate_id,
        users.email_verified_at,
        associates.active AS associate_active
      FROM sales_championship_users AS users
      LEFT JOIN sales_championship_associates AS associates
        ON associates.user_id = users.id
        AND associates.associate_id = users.associate_id
      WHERE LOWER(users.email) = ${email}
      LIMIT 1
    `;

    const users = result as unknown as LoginUser[];
    const user = users[0];

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    stage = "password_verification";
    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (!user.email_verified_at) {
      return NextResponse.json(
        { error: "Please verify your email address before signing in." },
        { status: 403 }
      );
    }

    if (user.status !== "active") {
      return NextResponse.json(
        {
          error:
            user.status === "pending"
              ? "Your account is awaiting manager approval."
              : "This account is not currently authorised to sign in.",
        },
        { status: 403 }
      );
    }

    if (
      user.role === "associate" &&
      (
        !user.associate_id ||
        user.associate_active !== true
      )
    ) {
      return NextResponse.json(
        {
          error:
            "Your associate position is not currently authorised to sign in.",
        },
        { status: 403 }
      );
    }

    if (
      user.role === "manager" &&
      user.associate_id !== null
    ) {
      return NextResponse.json(
        { error: "The manager account configuration is invalid." },
        { status: 403 }
      );
    }

    stage = "last_login_update";
    const updated = await sql`
      UPDATE sales_championship_users AS users
      SET last_login_at = NOW(),
          updated_at = NOW()
      WHERE users.id = ${user.id}::uuid
        AND users.status = 'active'
        AND users.email_verified_at IS NOT NULL
        AND (
          (
            users.role = 'manager'
            AND users.associate_id IS NULL
          )
          OR
          (
            users.role = 'associate'
            AND EXISTS (
              SELECT 1
              FROM sales_championship_associates AS associates
              WHERE associates.user_id = users.id
                AND associates.associate_id = users.associate_id
                AND associates.active = TRUE
            )
          )
        )
      RETURNING users.id
    `;

    const updatedRows = updated as unknown as Array<{ id: string }>;

    if (updatedRows.length !== 1) {
      return NextResponse.json(
        {
          error:
            "This account is not currently authorised to sign in.",
        },
        { status: 403 }
      );
    }

    stage = "session_creation";
    await createSalesSession({
      userId: user.id,
      email: user.email,
      role: user.role,
      associateId: user.associate_id,
    });

    return NextResponse.json({
      success: true,
      message: "Login successful.",
      role: user.role,
    });
  } catch (error) {
    console.error("Sales Championship login failed:", {
      stage,
      name: error instanceof Error ? error.name : "UnknownError",
      message: error instanceof Error ? error.message.slice(0, 400) : "Unknown failure",
      code:
        typeof error === "object" &&
        error !== null &&
        "code" in error
          ? String(error.code)
          : undefined,
    });

    return NextResponse.json(
      { error: "Unable to sign in right now. Please try again later." },
      { status: 500 }
    );
  }
}