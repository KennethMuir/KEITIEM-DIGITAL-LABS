import { NextRequest, NextResponse } from "next/server";
import { getSalesDatabase } from "@/lib/sales-championship/db";
import { getCurrentSalesUser } from "@/lib/sales-championship/current-user";
import { isAllowedSalesOrigin } from "@/lib/sales-championship/security";

type LeadStage =
  | "New"
  | "Contacted"
  | "Meeting"
  | "Proposal"
  | "Won"
  | "Lost";

type Body = Record<string, unknown>;

type LeadRow = {
  id: string;
  associate_id: string;
  client: string;
  contact: string;
  service: string;
  value: string | number;
  stage: LeadStage;
  created_at: string | Date;
};

const stages: LeadStage[] = [
  "New",
  "Contacted",
  "Meeting",
  "Proposal",
  "Won",
  "Lost",
];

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

function mapLead(row: LeadRow) {
  const createdAt =
    row.created_at instanceof Date
      ? row.created_at.toISOString().slice(0, 10)
      : String(row.created_at).slice(0, 10);

  return {
    id: String(row.id),
    associateId: String(row.associate_id),
    client: row.client,
    contact: row.contact,
    service: row.service,
    value: Number(row.value),
    stage: row.stage,
    createdAt,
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

async function readBody(request: NextRequest): Promise<Body | null> {
  try {
    const value: unknown = await request.json();
    return isBody(value) ? value : null;
  } catch {
    return null;
  }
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

    const client =
      typeof body.client === "string" ? body.client.trim() : "";
    const contact =
      typeof body.contact === "string" ? body.contact.trim() : "";
    const service =
      typeof body.service === "string" ? body.service.trim() : "";
    const value = Number(body.value ?? 0);

    if (
      !client ||
      client.length > 160 ||
      !contact ||
      contact.length > 240 ||
      !service ||
      service.length > 120 ||
      !Number.isFinite(value) ||
      value < 0
    ) {
      return errorResponse("Please provide valid lead details.", 400);
    }

    // Associates can only create leads under their own authenticated assignment.
    const associateId =
      user.role === "manager"
        ? typeof body.associateId === "string"
          ? body.associateId
          : ""
        : user.associateId!;

    if (!associateId) {
      return errorResponse("Select a valid associate.", 400);
    }

    const sql = getSalesDatabase();

    const rows = await sql`
      WITH inserted AS (
        INSERT INTO sales_championship_leads (
          associate_id,
          client,
          contact,
          service,
          value,
          stage,
          created_by_user_id
        )
        SELECT
          ${associateId},
          ${client},
          ${contact},
          ${service},
          ${value},
          'New',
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
          'lead.created',
          'lead',
          inserted.id::text,
          jsonb_build_object(
            'associateId', inserted.associate_id,
            'client', inserted.client,
            'contact', inserted.contact,
            'service', inserted.service,
            'value', inserted.value,
            'stage', inserted.stage
          )
        FROM inserted
        RETURNING id
      )
      SELECT
        inserted.id,
        inserted.associate_id,
        inserted.client,
        inserted.contact,
        inserted.service,
        inserted.value,
        inserted.stage,
        inserted.created_at
      FROM inserted
    `;

    const row = (rows as unknown as LeadRow[])[0];

    if (!row) {
      return errorResponse(
        "The selected associate does not exist.",
        404
      );
    }

    return NextResponse.json({
      success: true,
      lead: mapLead(row),
    }, { status: 201 });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales lead creation failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to create the lead.", 500);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const auth = await authorize(request);
    if (auth.response) return auth.response;

    const user = auth.user!;
    const body = await readBody(request);

    if (!body) {
      return errorResponse("A valid JSON request body is required.", 400);
    }

    const id = typeof body.id === "string" ? body.id : "";
    const stage = body.stage;

    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id) ||
      typeof stage !== "string" ||
      !stages.includes(stage as LeadStage)
    ) {
      return errorResponse("A valid lead ID and stage are required.", 400);
    }

    const isManager = user.role === "manager";
    const associateId = user.associateId;
    const sql = getSalesDatabase();

    const rows = await sql`
      WITH target AS MATERIALIZED (
        SELECT *
        FROM sales_championship_leads
        WHERE id = ${id}
          AND (${isManager} OR associate_id = ${associateId})
        FOR UPDATE
      ),
      updated AS (
        UPDATE sales_championship_leads AS lead
        SET stage = ${stage},
            updated_at = NOW()
        FROM target
        WHERE lead.id = target.id
        RETURNING lead.*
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
          'lead.stage_updated',
          'lead',
          updated.id::text,
          jsonb_build_object('stage', target.stage),
          jsonb_build_object('stage', updated.stage)
        FROM updated
        INNER JOIN target ON target.id = updated.id
        RETURNING id
      )
      SELECT
        updated.id,
        updated.associate_id,
        updated.client,
        updated.contact,
        updated.service,
        updated.value,
        updated.stage,
        updated.created_at
      FROM updated
    `;

    const row = (rows as unknown as LeadRow[])[0];

    if (!row) {
      return errorResponse("Lead not found or access denied.", 404);
    }

    return NextResponse.json({
      success: true,
      lead: mapLead(row),
    });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales lead update failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to update the lead.", 500);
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
      return errorResponse("A valid lead ID is required.", 400);
    }

    const isManager = user.role === "manager";
    const associateId = user.associateId;
    const sql = getSalesDatabase();

    const rows = await sql`
      WITH target AS MATERIALIZED (
        SELECT *
        FROM sales_championship_leads
        WHERE id = ${id}
          AND (${isManager} OR associate_id = ${associateId})
        FOR UPDATE
      ),
      deleted AS (
        DELETE FROM sales_championship_leads AS lead
        USING target
        WHERE lead.id = target.id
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
          'lead.deleted',
          'lead',
          deleted.id::text,
          jsonb_build_object(
            'associateId', deleted.associate_id,
            'client', deleted.client,
            'contact', deleted.contact,
            'service', deleted.service,
            'value', deleted.value,
            'stage', deleted.stage
          )
        FROM deleted
        RETURNING id
      )
      SELECT id FROM deleted
    `;

    if ((rows as unknown as Array<{ id: string }>).length === 0) {
      return errorResponse(
        "Lead not found, access denied, or it has recorded payments.",
        409
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales lead deletion failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    if (safeError?.code === "23503") {
      return errorResponse(
        "This lead has linked records and cannot be deleted.",
        409
      );
    }

    return errorResponse("Unable to delete the lead.", 500);
  }
}
