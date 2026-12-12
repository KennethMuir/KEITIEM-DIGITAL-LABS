import { NextRequest, NextResponse } from "next/server";
import { getSalesDatabase } from "@/lib/sales-championship/db";
import { getCurrentSalesUser } from "@/lib/sales-championship/current-user";
import { isAllowedSalesOrigin } from "@/lib/sales-championship/security";

type Body = Record<string, unknown>;

type BonusRow = {
  id: string;
  associate_id: string;
  month_start: string | Date;
  amount: number | string;
  reason: string;
};

function errorResponse(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

function isBody(value: unknown): value is Body {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

async function readBody(request: NextRequest): Promise<Body | null> {
  try {
    const value: unknown = await request.json();
    return isBody(value) ? value : null;
  } catch {
    return null;
  }
}

function validMonth(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}-01T00:00:00.000Z`);

  return (
    Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 7) === value
  );
}

function mapBonus(row: BonusRow) {
  const month =
    row.month_start instanceof Date
      ? row.month_start.toISOString().slice(0, 7)
      : String(row.month_start).slice(0, 7);

  return {
    id: String(row.id),
    associateId: String(row.associate_id),
    month,
    amount: Number(row.amount),
    reason: String(row.reason),
  };
}

async function authorize(request: NextRequest) {
  if (!isAllowedSalesOrigin(request)) {
    return {
      response: errorResponse("Request origin not allowed.", 403),
      user: null,
    };
  }

  const user = await getCurrentSalesUser();

  if (!user) {
    return {
      response: errorResponse("Authentication required.", 401),
      user: null,
    };
  }

  if (user.role !== "manager") {
    return {
      response: errorResponse("Manager permission required.", 403),
      user: null,
    };
  }

  return { response: null, user };
}

export async function POST(request: NextRequest) {
  try {
    const auth = await authorize(request);
    if (auth.response) return auth.response;

    const user = auth.user!;
    const body = await readBody(request);

    if (!body) {
      return errorResponse("A valid JSON request body is required.", 400);
    }

    const associateId =
      typeof body.associateId === "string" ? body.associateId : "";
    const month = body.month;
    const amount = Number(body.amount);
    const reason =
      typeof body.reason === "string" ? body.reason.trim() : "";

    if (
      !associateId ||
      !validMonth(month) ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !reason ||
      reason.length > 1000
    ) {
      return errorResponse("Please provide valid bonus details.", 400);
    }

    const sql = getSalesDatabase();

    const rows = await sql`
      WITH inserted AS (
        INSERT INTO sales_championship_bonuses (
          associate_id,
          month_start,
          amount,
          reason,
          awarded_by_user_id
        )
        SELECT
          ${associateId},
          ${`${month}-01`}::date,
          ${amount},
          ${reason},
          ${user.userId}
        WHERE EXISTS (
          SELECT 1
          FROM sales_championship_associates
          WHERE associate_id = ${associateId}
        )
        RETURNING *
      ),
      audited AS (
        INSERT INTO sales_championship_audit_log (
          actor_user_id,
          action,
          entity_type,
          entity_id,
          new_values
        )
        SELECT
          ${user.userId},
          'bonus.awarded',
          'bonus',
          inserted.id::text,
          jsonb_build_object(
            'associateId', inserted.associate_id,
            'month', inserted.month_start,
            'amount', inserted.amount,
            'reason', inserted.reason
          )
        FROM inserted
        RETURNING id
      )
      SELECT *
      FROM inserted
    `;

    const row = (rows as unknown as BonusRow[])[0];

    if (!row) {
      return errorResponse("The selected associate does not exist.", 404);
    }

    return NextResponse.json({
      success: true,
      bonus: mapBonus(row),
    }, { status: 201 });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales bonus creation failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to award the bonus.", 500);
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const auth = await authorize(request);
    if (auth.response) return auth.response;

    const user = auth.user!;
    const body = await readBody(request);

    if (!body) {
      return errorResponse("A valid JSON request body is required.", 400);
    }

    const id = typeof body.id === "string" ? body.id : "";

    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
    ) {
      return errorResponse("A valid bonus ID is required.", 400);
    }

    const sql = getSalesDatabase();

    const rows = await sql`
      WITH target AS MATERIALIZED (
        SELECT *
        FROM sales_championship_bonuses
        WHERE id = ${id}
        FOR UPDATE
      ),
      deleted AS (
        DELETE FROM sales_championship_bonuses AS bonus
        USING target
        WHERE bonus.id = target.id
        RETURNING target.*
      ),
      audited AS (
        INSERT INTO sales_championship_audit_log (
          actor_user_id,
          action,
          entity_type,
          entity_id,
          old_values
        )
        SELECT
          ${user.userId},
          'bonus.deleted',
          'bonus',
          deleted.id::text,
          jsonb_build_object(
            'associateId', deleted.associate_id,
            'month', deleted.month_start,
            'amount', deleted.amount,
            'reason', deleted.reason
          )
        FROM deleted
        RETURNING id
      )
      SELECT id FROM deleted
    `;

    if ((rows as unknown as Array<{ id: string }>).length === 0) {
      return errorResponse("Bonus not found.", 404);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales bonus deletion failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to delete the bonus.", 500);
  }
}
