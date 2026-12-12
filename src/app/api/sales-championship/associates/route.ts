import { NextRequest, NextResponse } from "next/server";
import { getSalesDatabase } from "@/lib/sales-championship/db";
import { getCurrentSalesUser } from "@/lib/sales-championship/current-user";
import { isAllowedSalesOrigin } from "@/lib/sales-championship/security";

function errorResponse(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

export async function PATCH(request: NextRequest) {
  try {
    if (!isAllowedSalesOrigin(request)) {
      return errorResponse("Request origin not allowed.", 403);
    }

    const user = await getCurrentSalesUser();

    if (!user) {
      return errorResponse("Authentication required.", 401);
    }

    if (user.role !== "manager") {
      return errorResponse("Manager permission required.", 403);
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return errorResponse("A valid JSON request body is required.", 400);
    }

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return errorResponse("A valid JSON request body is required.", 400);
    }

    const payload = body as Record<string, unknown>;
    const associateId = payload.associateId;
    const active = payload.active;

    if (
      typeof associateId !== "string" ||
      !/^associate-(?:[1-5]|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.test(associateId) ||
      typeof active !== "boolean"
    ) {
      return errorResponse("A valid associate ID and active status are required.", 400);
    }

    const sql = getSalesDatabase();

    const rows = await sql`
      WITH previous AS MATERIALIZED (
        SELECT associate_id, active
        FROM sales_championship_associates
        WHERE associate_id = ${associateId}
        FOR UPDATE
      ),
      updated AS (
        UPDATE sales_championship_associates AS associate
        SET
          active = ${active},
          updated_at = NOW()
        FROM previous
        WHERE associate.associate_id = previous.associate_id
        RETURNING associate.associate_id, associate.active, associate.updated_at
      ),
      audited AS (
        INSERT INTO sales_championship_audit_log (
          actor_user_id,
          action,
          entity_type,
          entity_id,
          old_values,
          new_values
        )
        SELECT
          ${user.userId},
          CASE
            WHEN updated.active THEN 'associate.activated'
            ELSE 'associate.deactivated'
          END,
          'associate',
          updated.associate_id,
          jsonb_build_object('active', previous.active),
          jsonb_build_object('active', updated.active)
        FROM updated
        JOIN previous
          ON previous.associate_id = updated.associate_id
        RETURNING id
      )
      SELECT associate_id, active, updated_at
      FROM updated
    `;

    const row = (
      rows as unknown as Array<{
        associate_id: string;
        active: boolean;
        updated_at: string | Date;
      }>
    )[0];

    if (!row) {
      return errorResponse("Associate not found.", 404);
    }

    return NextResponse.json({
      success: true,
      associate: {
        id: row.associate_id,
        active: row.active,
        updatedAt: row.updated_at,
      },
    });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Associate status update failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to update associate status.", 500);
  }
}
