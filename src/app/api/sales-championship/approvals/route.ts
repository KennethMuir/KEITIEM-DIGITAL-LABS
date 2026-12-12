import { NextRequest, NextResponse } from "next/server";
import { getSalesDatabase } from "@/lib/sales-championship/db";
import { getCurrentSalesUser } from "@/lib/sales-championship/current-user";
import { isAllowedSalesOrigin } from "@/lib/sales-championship/security";


type PendingAccount = {
  id: string;
  email: string;
  created_at: string;
  email_verified_at: string | null;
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

export async function GET() {
  try {
    const authorization = await requireManager();

    if (!authorization.user) {
      return authorization.response;
    }

    const sql = getSalesDatabase();

    const pendingResult = await sql`
      SELECT
        id,
        email,
        created_at,
        email_verified_at
      FROM sales_championship_users
      WHERE role = 'associate'
        AND status = 'pending'
      ORDER BY created_at ASC
    `;

    const pending = pendingResult as unknown as PendingAccount[];

    return NextResponse.json({
      success: true,
      applications: pending,
    });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales approval listing failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to load applications.", 500);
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

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return errorResponse("Invalid request body.", 400);
    }

    const data = body as Record<string, unknown>;
    const userId = data.userId;
    const action = data.action;

    if (
      typeof userId !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId)
    ) {
      return errorResponse("Invalid application identifier.", 400);
    }

    const sql = getSalesDatabase();
    const managerId = authorization.user.userId;

    if (action === "reject") {
      const result = (await sql`
        WITH rejected_account AS (
          UPDATE sales_championship_users
          SET
            status = 'rejected',
            updated_at = NOW()
          WHERE id = ${userId}::uuid
            AND role = 'associate'
            AND status = 'pending'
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
            ${managerId}::uuid,
            'associate.rejected',
            'associate',
            rejected_account.id::text,
            jsonb_build_object(
              'status', 'pending',
              'email', rejected_account.email
            ),
            jsonb_build_object(
              'status', 'rejected',
              'email', rejected_account.email
            )
          FROM rejected_account
          RETURNING id
        )
        SELECT rejected_account.id
        FROM rejected_account
        CROSS JOIN audit_entry
      `) as unknown as Array<{ id: string }>;

      if (result.length !== 1) {
        return errorResponse(
          "This application is no longer pending or could not be found.",
          409
        );
      }

      return NextResponse.json({
        success: true,
        message: "Application rejected.",
      });
    }

    if (action === "approve") {
      const associateId = `associate-${userId.toLowerCase()}`;
      const displayName = data.displayName;

      if (
        typeof displayName !== "string" ||
        !displayName.trim() ||
        displayName.trim().length > 80
      ) {
        return errorResponse(
          "Enter an associate name of no more than 80 characters.",
          400
        );
      }



      const result = (await sql`
        WITH approved_account AS (
          UPDATE sales_championship_users
          SET
            status = 'active',
            associate_id = ${associateId},
            approved_at = NOW(),
            approved_by = ${managerId}::uuid,
            updated_at = NOW()
          WHERE id = ${userId}::uuid
            AND role = 'associate'
            AND status = 'pending'
            AND email_verified_at IS NOT NULL
            AND associate_id IS NULL
            AND NOT EXISTS (
              SELECT 1
              FROM sales_championship_users AS occupied
              WHERE occupied.associate_id = ${associateId}
            )
          RETURNING id, associate_id, email
        ),
        associate_profile AS (
          INSERT INTO sales_championship_associates (
            associate_id,
            user_id,
            display_name,
            active
          )
          SELECT
            associate_id,
            id,
            ${displayName.trim()},
            TRUE
          FROM approved_account
          RETURNING associate_id, user_id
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
            ${managerId}::uuid,
            'associate.approved',
            'associate',
            associate_profile.associate_id,
            NULL,
            jsonb_build_object(
              'user_id', associate_profile.user_id,
              'associate_id', associate_profile.associate_id,
              'display_name', ${displayName.trim()},
              'email', approved_account.email,
              'status', 'active'
            )
          FROM associate_profile
          INNER JOIN approved_account
            ON approved_account.id = associate_profile.user_id
          RETURNING id
        )
        SELECT
          approved_account.id,
          approved_account.associate_id
        FROM approved_account
        INNER JOIN associate_profile
          ON associate_profile.user_id = approved_account.id
        CROSS JOIN audit_entry
      `) as unknown as Array<{
        id: string;
        associate_id: string;
      }>;

      if (result.length !== 1) {
        return errorResponse(
          "Approval could not be completed. The account may not be verified or may no longer be pending.",
          409
        );
      }

      return NextResponse.json({
        success: true,
        message: "Associate approved, activated and added to the programme.",
        associateId: result[0].associate_id,
        displayName: displayName.trim(),
      });
    }

    return errorResponse("Unsupported approval action.", 400);
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    if (safeError?.code === "23505") {
      return errorResponse(
        "This account could not be approved because its associate assignment conflicts with an existing record. Refresh and try again.",
        409
      );
    }
    console.error("Sales approval action failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to process this application.", 500);
  }
}
