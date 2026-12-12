import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import { createHash, randomBytes } from "node:crypto";
import { getSalesDatabase } from "@/lib/sales-championship/db";
import { isAllowedSalesOrigin } from "@/lib/sales-championship/security";
import {
  checkSalesRateLimit,
  getSalesClientIp,
} from "@/lib/sales-championship/rate-limit";

const SITE_URL = "https://keitiemdigitallabs.com";

const INVALID_INVITATION = {
  error: "This invitation is invalid, expired, or has already been used.",
};

function normalizeEmail(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export async function POST(request: NextRequest) {
  if (!isAllowedSalesOrigin(request)) {
    return NextResponse.json(
      { error: "Request origin is not permitted." },
      { status: 403 }
    );
  }

  let createdUserId: string | null = null;
  let claimedInvitationId: string | null = null;

  try {
    const ip = getSalesClientIp(request);
    const ipLimit = await checkSalesRateLimit(
      "register-ip",
      ip,
      5,
      60 * 60
    );

    if (!ipLimit.allowed) {
      return NextResponse.json(
        { error: "Too many registration attempts. Please try again later." },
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
        { error: "Invalid registration details." },
        { status: 400 }
      );
    }

    const input = body as Record<string, unknown>;
    const email = normalizeEmail(input.email);
    const password =
      typeof input.password === "string" ? input.password : "";
    const inviteToken =
      typeof input.inviteToken === "string" ? input.inviteToken : "";

    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { error: "Enter a valid email address." },
        { status: 400 }
      );
    }

    if (!/^[a-f0-9]{64}$/i.test(inviteToken)) {
      return NextResponse.json(INVALID_INVITATION, { status: 400 });
    }

    if (
      password.length < 12 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return NextResponse.json(
        {
          error:
            "Your password must contain at least 12 characters and no more than 72 UTF-8 bytes.",
        },
        { status: 400 }
      );
    }

    const emailLimit = await checkSalesRateLimit(
      "register-email",
      email,
      3,
      60 * 60
    );

    if (!emailLimit.allowed) {
      return NextResponse.json(
        { error: "Too many registration attempts. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(emailLimit.retryAfterSeconds) },
        }
      );
    }

    const sql = getSalesDatabase();
    const tokenHash = createHash("sha256")
      .update(inviteToken)
      .digest("hex");

    // Preliminary check avoids expensive password hashing for invalid
    // invitations. The invitation is checked again atomically below.
    const invitationCheck = await sql`
      SELECT id
      FROM sales_championship_invitations
      WHERE token_hash = ${tokenHash}
        AND email = ${email}
        AND expires_at > NOW()
        AND used_at IS NULL
        AND revoked_at IS NULL
      LIMIT 1
    `;

    const validInvitations = invitationCheck as unknown as Array<{
      id: string;
    }>;

    if (!validInvitations[0]) {
      return NextResponse.json(INVALID_INVITATION, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const verificationToken = randomBytes(32).toString("hex");
    const verificationTokenHash = createHash("sha256")
      .update(verificationToken)
      .digest("hex");

    const verificationExpiresAt = new Date(Date.now() + 30 * 60 * 1000);

    // Claim the invitation, create the pending account, create its
    // verification token, and audit the registration in one statement.
    const inserted = await sql`
      WITH claimed_invitation AS (
        UPDATE sales_championship_invitations
        SET used_at = NOW()
        WHERE token_hash = ${tokenHash}
          AND email = ${email}
          AND expires_at > NOW()
          AND used_at IS NULL
          AND revoked_at IS NULL
        RETURNING id, email
      ),
      new_user AS (
        INSERT INTO sales_championship_users (
          email,
          password_hash,
          role,
          status,
          created_at,
          updated_at
        )
        SELECT
          claimed_invitation.email,
          ${passwordHash},
          'associate',
          'pending',
          NOW(),
          NOW()
        FROM claimed_invitation
        RETURNING id
      ),
      new_token AS (
        INSERT INTO sales_championship_tokens (
          user_id,
          token_hash,
          purpose,
          expires_at,
          created_at
        )
        SELECT
          new_user.id,
          ${verificationTokenHash},
          'email_verification',
          ${verificationExpiresAt.toISOString()}::timestamptz,
          NOW()
        FROM new_user
        RETURNING id
      ),
      audit_entry AS (
        INSERT INTO sales_championship_audit_log (
          actor_user_id,
          action,
          entity_type,
          entity_id,
          old_values,
          new_values
        )
        SELECT
          NULL,
          'invitation.registration_started',
          'invitation',
          claimed_invitation.id::text,
          NULL,
          jsonb_build_object(
            'email', claimed_invitation.email,
            'account_created', TRUE
          )
        FROM claimed_invitation
        CROSS JOIN new_user
        RETURNING id
      )
      SELECT
        new_user.id,
        claimed_invitation.id AS invitation_id
      FROM new_user
      CROSS JOIN claimed_invitation
      CROSS JOIN new_token
      CROSS JOIN audit_entry
    `;

    const insertedRows = inserted as unknown as Array<{
      id: string;
      invitation_id: string;
    }>;

    if (!insertedRows[0]?.id || !insertedRows[0]?.invitation_id) {
      return NextResponse.json(INVALID_INVITATION, { status: 400 });
    }

    createdUserId = insertedRows[0].id;
    claimedInvitationId = insertedRows[0].invitation_id;

    const {
      SMTP_HOST,
      SMTP_CONNECT_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
    } = process.env;

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
      throw new Error("SMTP configuration is incomplete.");
    }

    const port = Number(SMTP_PORT);

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error("SMTP port configuration is invalid.");
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_CONNECT_HOST || SMTP_HOST,
      port,
      secure: port === 465,
      tls: {
        servername: SMTP_HOST,
        minVersion: "TLSv1.2",
      },
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 20000,
      greetingTimeout: 15000,
      socketTimeout: 30000,
    });

    const verificationUrl = new URL(
      "/sales-championship/verify",
      SITE_URL
    );

    verificationUrl.searchParams.set("token", verificationToken);

    await transporter.sendMail({
      from: `"KEITIEM DIGITAL LABS" <${SMTP_USER}>`,
      to: email,
      subject: "Verify your KEITIEM Sales Championship account",
      text: [
        "Welcome to the KEITIEM Sales Championship.",
        "",
        "Please verify your email address using the link below:",
        verificationUrl.toString(),
        "",
        "This link expires in 30 minutes.",
        "After email verification, your application will await manager approval.",
        "",
        "If you did not request this account, you can ignore this email.",
      ].join("\n"),
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Your registration has been received. Check your email for verification instructions.",
      },
      { status: 201 }
    );
  } catch (error) {
    const dbError = error as { code?: string };

    if (dbError?.code === "23505") {
      return NextResponse.json(INVALID_INVITATION, { status: 400 });
    }

    // If email delivery fails, remove the unverified account and release
    // the invitation only when that account was successfully deleted.
    if (createdUserId && claimedInvitationId) {
      try {
        const sql = getSalesDatabase();

        await sql`
          WITH deleted_user AS (
            DELETE FROM sales_championship_users
            WHERE id = ${createdUserId}::uuid
              AND email_verified_at IS NULL
            RETURNING id
          ),
          released_invitation AS (
            UPDATE sales_championship_invitations
            SET used_at = NULL
            WHERE id = ${claimedInvitationId}::uuid
              AND used_at IS NOT NULL
              AND revoked_at IS NULL
              AND EXISTS (SELECT 1 FROM deleted_user)
            RETURNING id
          ),
          audit_entry AS (
            INSERT INTO sales_championship_audit_log (
              actor_user_id,
              action,
              entity_type,
              entity_id,
              old_values,
              new_values
            )
            SELECT
              NULL,
              'invitation.delivery_failed',
              'invitation',
              id::text,
              jsonb_build_object('registration_started', TRUE),
              jsonb_build_object(
                'account_deleted', TRUE,
                'invitation_released', TRUE
              )
            FROM released_invitation
            RETURNING id
          )
          SELECT id FROM audit_entry
        `;
      } catch (cleanupError) {
        console.error("Registration cleanup failed:", {
          name:
            cleanupError instanceof Error
              ? cleanupError.name
              : "UnknownError",
        });
      }
    }

    console.error("Sales Championship registration failed:", {
      name: error instanceof Error ? error.name : "UnknownError",
      code: dbError?.code || "Unavailable",
    });

    return NextResponse.json(
      {
        error:
          "Registration could not be completed. Please try again later.",
      },
      { status: 500 }
    );
  }
}
