import { NextRequest, NextResponse } from "next/server";
import { getSalesDatabase } from "@/lib/sales-championship/db";
import { getCurrentSalesUser } from "@/lib/sales-championship/current-user";
import { isAllowedSalesOrigin } from "@/lib/sales-championship/security";

type Body = Record<string, unknown>;

type ReportRow = {
  id: string;
  associate_id: string;
  report_date: string | Date;
  leads: number | string;
  meetings: number | string;
  proposals: number | string;
  follow_ups: number | string;
  revenue: number | string;
  professionalism: number | string;
  notes: string;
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

function mapReport(row: ReportRow) {
  const date =
    row.report_date instanceof Date
      ? row.report_date.toISOString().slice(0, 10)
      : String(row.report_date).slice(0, 10);

  return {
    id: String(row.id),
    associateId: String(row.associate_id),
    date,
    leads: Number(row.leads),
    meetings: Number(row.meetings),
    proposals: Number(row.proposals),
    followUps: Number(row.follow_ups),
    revenue: Number(row.revenue),
    professionalism: Number(row.professionalism),
    notes: String(row.notes ?? ""),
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

  if (user.role === "associate" && !user.associateId) {
    return {
      response: errorResponse("Associate assignment required.", 403),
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

    const reportDate = body.date;
    const clientAssociateId =
      typeof body.associateId === "string" ? body.associateId : "";

    const associateId =
      user.role === "manager"
        ? clientAssociateId
        : user.associateId!;

    const metrics = {
      leads: Number(body.leads),
      meetings: Number(body.meetings),
      proposals: Number(body.proposals),
      followUps: Number(body.followUps),
      revenue: Number(body.revenue),
      professionalism: Number(body.professionalism),
    };

    const notes =
      typeof body.notes === "string" ? body.notes.trim() : "";

    if (
      !associateId ||
      !validDateOnly(reportDate) ||
      !Number.isSafeInteger(metrics.leads) ||
      metrics.leads < 0 ||
      !Number.isSafeInteger(metrics.meetings) ||
      metrics.meetings < 0 ||
      !Number.isSafeInteger(metrics.proposals) ||
      metrics.proposals < 0 ||
      !Number.isSafeInteger(metrics.followUps) ||
      metrics.followUps < 0 ||
      !Number.isFinite(metrics.revenue) ||
      metrics.revenue < 0 ||
      !Number.isFinite(metrics.professionalism) ||
      metrics.professionalism < 0 ||
      metrics.professionalism > 5 ||
      notes.length > 5000
    ) {
      return errorResponse("Please provide valid daily report details.", 400);
    }

    const sql = getSalesDatabase();

    const rows = await sql`
      WITH inserted AS (
        INSERT INTO sales_championship_reports (
          associate_id,
          report_date,
          leads,
          meetings,
          proposals,
          follow_ups,
          revenue,
          professionalism,
          notes,
          created_by_user_id
        )
        SELECT
          ${associateId},
          ${reportDate},
          ${metrics.leads},
          ${metrics.meetings},
          ${metrics.proposals},
          ${metrics.followUps},
          ${metrics.revenue},
          ${metrics.professionalism},
          ${notes},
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
          'report.created',
          'report',
          inserted.id::text,
          jsonb_build_object(
            'associateId', inserted.associate_id,
            'date', inserted.report_date,
            'leads', inserted.leads,
            'meetings', inserted.meetings,
            'proposals', inserted.proposals,
            'followUps', inserted.follow_ups,
            'revenue', inserted.revenue,
            'professionalism', inserted.professionalism,
            'notes', inserted.notes
          )
        FROM inserted
        RETURNING id
      )
      SELECT *
      FROM inserted
    `;

    const row = (rows as unknown as ReportRow[])[0];

    if (!row) {
      return errorResponse("The selected associate does not exist.", 404);
    }

    return NextResponse.json({
      success: true,
      report: mapReport(row),
    }, { status: 201 });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    if (safeError?.code === "23505") {
      return errorResponse(
        "A report already exists for this associate and date.",
        409
      );
    }

    console.error("Sales report creation failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to create the daily report.", 500);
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
      return errorResponse("A valid report ID is required.", 400);
    }

    const isManager = user.role === "manager";
    const associateId = user.associateId;
    const sql = getSalesDatabase();

    const rows = await sql`
      WITH target AS MATERIALIZED (
        SELECT *
        FROM sales_championship_reports
        WHERE id = ${id}
          AND (${isManager} OR associate_id = ${associateId})
        FOR UPDATE
      ),
      deleted AS (
        DELETE FROM sales_championship_reports AS report
        USING target
        WHERE report.id = target.id
        RETURNING report.*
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
          'report.deleted',
          'report',
          deleted.id::text,
          jsonb_build_object(
            'associateId', deleted.associate_id,
            'date', deleted.report_date,
            'leads', deleted.leads,
            'meetings', deleted.meetings,
            'proposals', deleted.proposals,
            'followUps', deleted.follow_ups,
            'revenue', deleted.revenue,
            'professionalism', deleted.professionalism,
            'notes', deleted.notes
          )
        FROM deleted
        RETURNING id
      )
      SELECT id FROM deleted
    `;

    if ((rows as unknown as Array<{ id: string }>).length === 0) {
      return errorResponse("Report not found or access denied.", 404);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales report deletion failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to delete the daily report.", 500);
  }
}
