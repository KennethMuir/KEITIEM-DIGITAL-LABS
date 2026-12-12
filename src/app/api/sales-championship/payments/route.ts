import { NextRequest, NextResponse } from "next/server";
import { getSalesDatabase } from "@/lib/sales-championship/db";
import { getCurrentSalesUser } from "@/lib/sales-championship/current-user";
import { isAllowedSalesOrigin } from "@/lib/sales-championship/security";

type Body = Record<string, unknown>;

type PaymentRow = {
  id: string;
  lead_id: string;
  amount: string | number;
  payment_date: string | Date;
  reference: string;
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

function validDateOnly(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

function mapPayment(row: PaymentRow) {
  const date =
    row.payment_date instanceof Date
      ? row.payment_date.toISOString().slice(0, 10)
      : String(row.payment_date).slice(0, 10);

  return {
    id: String(row.id),
    leadId: String(row.lead_id),
    amount: Number(row.amount),
    date,
    reference: String(row.reference ?? ""),
  };
}

async function authorizeManager(request: NextRequest) {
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
    const auth = await authorizeManager(request);
    if (auth.response) return auth.response;

    const user = auth.user!;
    const body = await readBody(request);

    if (!body) {
      return errorResponse("A valid JSON request body is required.", 400);
    }

    const leadId = typeof body.leadId === "string" ? body.leadId : "";
    const amount = Number(body.amount);
    const paymentDate = body.date;
    const reference =
      typeof body.reference === "string" ? body.reference.trim() : "";

    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(leadId) ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      amount > 999999999999 ||
      !validDateOnly(paymentDate) ||
      reference.length > 240
    ) {
      return errorResponse("Please provide valid payment details.", 400);
    }

    const sql = getSalesDatabase();

    const rows = await sql`
      WITH inserted AS (
        INSERT INTO sales_championship_payments (
          lead_id,
          amount,
          payment_date,
          reference,
          recorded_by_user_id
        )
        SELECT
          lead.id,
          ${amount},
          ${paymentDate},
          ${reference},
          ${user.userId}
        FROM sales_championship_leads AS lead
        WHERE lead.id = ${leadId}
          AND lead.stage = 'Won'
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
          'payment.created',
          'payment',
          inserted.id::text,
          jsonb_build_object(
            'leadId', inserted.lead_id,
            'amount', inserted.amount,
            'date', inserted.payment_date,
            'reference', inserted.reference
          )
        FROM inserted
        RETURNING id
      )
      SELECT
        id,
        lead_id,
        amount,
        payment_date,
        reference
      FROM inserted
    `;

    const row = (rows as unknown as PaymentRow[])[0];

    if (!row) {
      return errorResponse(
        "The selected lead does not exist or is not marked Won.",
        404
      );
    }

    return NextResponse.json({
      success: true,
      payment: mapPayment(row),
    }, { status: 201 });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales payment creation failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to record the payment.", 500);
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const auth = await authorizeManager(request);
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
      return errorResponse("A valid payment ID is required.", 400);
    }

    const sql = getSalesDatabase();

    const rows = await sql`
      WITH target AS MATERIALIZED (
        SELECT *
        FROM sales_championship_payments
        WHERE id = ${id}
        FOR UPDATE
      ),
      deleted AS (
        DELETE FROM sales_championship_payments AS payment
        USING target
        WHERE payment.id = target.id
        RETURNING payment.*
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
          'payment.deleted',
          'payment',
          deleted.id::text,
          jsonb_build_object(
            'leadId', deleted.lead_id,
            'amount', deleted.amount,
            'date', deleted.payment_date,
            'reference', deleted.reference
          )
        FROM deleted
        RETURNING id
      )
      SELECT id FROM deleted
    `;

    if ((rows as unknown as Array<{ id: string }>).length === 0) {
      return errorResponse("Payment not found.", 404);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales payment deletion failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to delete the payment.", 500);
  }
}
