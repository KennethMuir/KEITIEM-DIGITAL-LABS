import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { createHash, randomBytes } from "node:crypto";
import { getSalesDatabase } from "@/lib/sales-championship/db";
import { getCurrentSalesUser } from "@/lib/sales-championship/current-user";
import { isAllowedSalesOrigin } from "@/lib/sales-championship/security";

const SITE_URL = "https://keitiemdigitallabs.com";
const INVITATION_VALIDITY_HOURS = 24;

type InvitationRow = {
  id: string;
  email: string;
  created_at: string;
  expires_at: string;
  used_at: string | null;
  revoked_at: string | null;
};

function errorResponse(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

async function requireManager() {
  const user = await getCurrentSalesUser();

  if (!user) {
    return {
      user: null,
      response: errorResponse("Authentication required.", 401),
    };
  }

  if (user.role !== "manager" || user.associateId !== null) {
    return {
      user: null,
      response: errorResponse("Manager access required.", 403),
    };
  }

  return { user, response: null };
}

function createTransporter() {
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

  return {
    transporter: nodemailer.createTransport({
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
    }),
    sender: SMTP_USER,
  };
}

export async function GET() {
  try {
    const authorization = await requireManager();

    if (!authorization.user) {
      return authorization.response;
    }

    const sql = getSalesDatabase();

    const rows = await sql`
      SELECT
        id,
        email,
        created_at,
        expires_at,
        used_at,
        revoked_at
      FROM sales_championship_invitations
      ORDER BY created_at DESC
      LIMIT 100
    `;

    return NextResponse.json({
      success: true,
      invitations: rows as unknown as InvitationRow[],
    });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales invitations listing failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to load invitations.", 500);
  }
}

export async function POST(request: NextRequest) {
  if (!isAllowedSalesOrigin(request)) {
    return errorResponse("Request origin not allowed.", 403);
  }

  try {
    const authorization = await requireManager();

    if (!authorization.user) {
      return authorization.response;
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid request body.", 400);
    }

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return errorResponse("Invalid request body.", 400);
    }

    const input = body as Record<string, unknown>;
    const email =
      typeof input.email === "string"
        ? input.email.trim().toLowerCase()
        : "";

    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return errorResponse("Enter a valid email address.", 400);
    }

    const sql = getSalesDatabase();

    const existing = await sql`
      SELECT id
      FROM sales_championship_users
      WHERE LOWER(email) = ${email}
      LIMIT 1
    `;

    const existingRows = existing as unknown as Array<{ id: string }>;

    if (existingRows.length > 0) {
      return errorResponse(
        "An account already exists for this email address.",
        409
      );
    }

    const token = randomBytes(32).toString("hex");
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const expiresAt = new Date(
      Date.now() + INVITATION_VALIDITY_HOURS * 60 * 60 * 1000
    );

    const inserted = await sql`
      WITH revoked_previous AS (
        UPDATE sales_championship_invitations
        SET revoked_at = NOW()
        WHERE email = ${email}
          AND used_at IS NULL
          AND revoked_at IS NULL
        RETURNING id, email, expires_at
      ),
      replacement_audit AS (
        INSERT INTO sales_championship_audit_log (
          actor_user_id,
          action,
          entity_type,
          entity_id,
          old_values,
          new_values
        )
        SELECT
          ${authorization.user.userId}::uuid,
          'invitation.replaced',
          'invitation',
          id::text,
          jsonb_build_object(
            'email', email,
            'expires_at', expires_at,
            'revoked', FALSE
          ),
          jsonb_build_object(
            'revoked', TRUE,
            'reason', 'replacement_issued'
          )
        FROM revoked_previous
        RETURNING id
      ),
      new_invitation AS (
        INSERT INTO sales_championship_invitations (
          email,
          token_hash,
          invited_by_user_id,
          expires_at
        )
        SELECT
          ${email},
          ${tokenHash},
          ${authorization.user.userId}::uuid,
          ${expiresAt.toISOString()}::timestamptz
        FROM (
          SELECT COUNT(*) AS revoked_count
          FROM revoked_previous
        ) AS previous_invitations
        RETURNING id, email, created_at, expires_at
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
          ${authorization.user.userId}::uuid,
          'invitation.created',
          'invitation',
          id::text,
          NULL,
          jsonb_build_object(
            'email', email,
            'expires_at', expires_at
          )
        FROM new_invitation
        RETURNING id
      )
      SELECT
        new_invitation.id,
        new_invitation.email,
        new_invitation.created_at,
        new_invitation.expires_at
      FROM new_invitation
      CROSS JOIN audit_entry
    `;

    const insertedRows = inserted as unknown as Array<{
      id: string;
      email: string;
      created_at: string;
      expires_at: string;
    }>;

    const invitation = insertedRows[0];

    if (!invitation) {
      throw new Error("Invitation creation did not return an identifier.");
    }

    try {
      const { transporter, sender } = createTransporter();

      const registrationUrl = new URL(
        "/sales-championship/register",
        SITE_URL
      );

      registrationUrl.searchParams.set("invite", token);

      await transporter.sendMail({
        from: `"KEITIEM DIGITAL LABS" <${sender}>`,
        to: email,
        subject: "Your KEITIEM Sales Championship invitation",
        text: [
          "You have been invited to join the KEITIEM Sales Championship.",
          "",
          "Use the following link to create your participant account:",
          registrationUrl.toString(),
          "",
          "This invitation is linked to your email address and expires in 24 hours.",
          "It can only be used once.",
          "",
          "If you were not expecting this invitation, you can ignore this email.",
        ].join("\n"),
      });
    } catch (emailError) {
      const safeEmailError = emailError as { name?: string; code?: string };

      console.error("Sales invitation email delivery failed:", {
        name: safeEmailError?.name,
        code: safeEmailError?.code,
      });

      await sql`
        WITH revoked AS (
          UPDATE sales_championship_invitations
          SET revoked_at = NOW()
          WHERE id = ${invitation.id}::uuid
            AND used_at IS NULL
            AND revoked_at IS NULL
          RETURNING id, email
        )
        INSERT INTO sales_championship_audit_log (
          actor_user_id,
          action,
          entity_type,
          entity_id,
          old_values,
          new_values
        )
        SELECT
          ${authorization.user.userId}::uuid,
          'invitation.delivery_failed',
          'invitation',
          id::text,
          jsonb_build_object('email', email),
          jsonb_build_object('revoked', TRUE)
        FROM revoked
      `;

      return errorResponse(
        "The invitation could not be emailed. The invitation has been revoked; please try again.",
        502
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Invitation sent successfully.",
        invitation: {
          id: invitation.id,
          email: invitation.email,
          createdAt: invitation.created_at,
          expiresAt: invitation.expires_at,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales invitation creation failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to create the invitation.", 500);
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAllowedSalesOrigin(request)) {
    return errorResponse("Request origin not allowed.", 403);
  }

  try {
    const authorization = await requireManager();

    if (!authorization.user) {
      return authorization.response;
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid request body.", 400);
    }

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return errorResponse("Invalid request body.", 400);
    }

    const id = (body as Record<string, unknown>).id;

    if (
      typeof id !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
    ) {
      return errorResponse("Invalid invitation identifier.", 400);
    }

    const sql = getSalesDatabase();

    const result = await sql`
      WITH revoked AS (
        UPDATE sales_championship_invitations
        SET revoked_at = NOW()
        WHERE id = ${id}::uuid
          AND used_at IS NULL
          AND revoked_at IS NULL
        RETURNING id, email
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
          ${authorization.user.userId}::uuid,
          'invitation.revoked',
          'invitation',
          id::text,
          jsonb_build_object('email', email, 'revoked', FALSE),
          jsonb_build_object('revoked', TRUE)
        FROM revoked
        RETURNING id
      )
      SELECT revoked.id
      FROM revoked
      CROSS JOIN audit_entry
    `;

    const revokedRows = result as unknown as Array<{ id: string }>;

    if (revokedRows.length !== 1) {
      return errorResponse(
        "Invitation not found, already used, or already revoked.",
        409
      );
    }

    return NextResponse.json({
      success: true,
      message: "Invitation revoked.",
    });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales invitation revocation failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to revoke the invitation.", 500);
  }
}
