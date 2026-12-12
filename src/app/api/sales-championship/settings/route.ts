import { NextRequest, NextResponse } from "next/server";
import { getSalesDatabase } from "@/lib/sales-championship/db";
import { getCurrentSalesUser } from "@/lib/sales-championship/current-user";
import { isAllowedSalesOrigin } from "@/lib/sales-championship/security";

type Body = Record<string, unknown>;

type SettingsRow = {
  start_date: string | Date;
  duration: number | string;
  commission_rate: number | string;
  weekly_revenue_target: number | string;
  weekly_lead_target: number | string;
  weekly_meeting_target: number | string;
  weekly_proposal_target: number | string;
  weekly_follow_up_target: number | string;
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

function mapSettings(row: SettingsRow) {
  const startDate =
    row.start_date instanceof Date
      ? row.start_date.toISOString().slice(0, 10)
      : String(row.start_date).slice(0, 10);

  return {
    startDate,
    duration: Number(row.duration),
    commissionRate: Number(row.commission_rate),
    weeklyRevenueTarget: Number(row.weekly_revenue_target),
    weeklyLeadTarget: Number(row.weekly_lead_target),
    weeklyMeetingTarget: Number(row.weekly_meeting_target),
    weeklyProposalTarget: Number(row.weekly_proposal_target),
    weeklyFollowUpTarget: Number(row.weekly_follow_up_target),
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

export async function PATCH(request: NextRequest) {
  try {
    const auth = await authorize(request);
    if (auth.response) return auth.response;

    const user = auth.user!;
    const body = await readBody(request);

    if (!body) {
      return errorResponse("A valid JSON request body is required.", 400);
    }

    const startDate = body.startDate;
    const duration = Number(body.duration);
    const commissionRate = Number(body.commissionRate);
    const weeklyRevenueTarget = Number(body.weeklyRevenueTarget);
    const weeklyLeadTarget = Number(body.weeklyLeadTarget);
    const weeklyMeetingTarget = Number(body.weeklyMeetingTarget);
    const weeklyProposalTarget = Number(body.weeklyProposalTarget);
    const weeklyFollowUpTarget = Number(body.weeklyFollowUpTarget);

    if (
      !validDateOnly(startDate) ||
      !Number.isInteger(duration) ||
      duration < 1 ||
      duration > 365 ||
      !Number.isFinite(commissionRate) ||
      commissionRate < 0 ||
      commissionRate > 100 ||
      !Number.isFinite(weeklyRevenueTarget) ||
      weeklyRevenueTarget < 0 ||
      !Number.isSafeInteger(weeklyLeadTarget) ||
      weeklyLeadTarget < 0 ||
      !Number.isSafeInteger(weeklyMeetingTarget) ||
      weeklyMeetingTarget < 0 ||
      !Number.isSafeInteger(weeklyProposalTarget) ||
      weeklyProposalTarget < 0 ||
      !Number.isSafeInteger(weeklyFollowUpTarget) ||
      weeklyFollowUpTarget < 0
    ) {
      return errorResponse("Please provide valid championship settings.", 400);
    }

    const sql = getSalesDatabase();

    const rows = await sql`
      WITH previous AS MATERIALIZED (
        SELECT *
        FROM sales_championship_settings
        WHERE singleton = TRUE
        FOR UPDATE
      ),
      updated AS (
        UPDATE sales_championship_settings
        SET
          start_date = ${startDate},
          duration = ${duration},
          commission_rate = ${commissionRate},
          weekly_revenue_target = ${weeklyRevenueTarget},
          weekly_lead_target = ${weeklyLeadTarget},
          weekly_meeting_target = ${weeklyMeetingTarget},
          weekly_proposal_target = ${weeklyProposalTarget},
          weekly_follow_up_target = ${weeklyFollowUpTarget},
          updated_by_user_id = ${user.userId},
          updated_at = NOW()
        WHERE singleton = TRUE
        RETURNING *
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
          'settings.updated',
          'settings',
          'singleton',
          jsonb_build_object(
            'startDate', previous.start_date,
            'duration', previous.duration,
            'commissionRate', previous.commission_rate,
            'weeklyRevenueTarget', previous.weekly_revenue_target,
            'weeklyLeadTarget', previous.weekly_lead_target,
            'weeklyMeetingTarget', previous.weekly_meeting_target,
            'weeklyProposalTarget', previous.weekly_proposal_target,
            'weeklyFollowUpTarget', previous.weekly_follow_up_target
          ),
          jsonb_build_object(
            'startDate', updated.start_date,
            'duration', updated.duration,
            'commissionRate', updated.commission_rate,
            'weeklyRevenueTarget', updated.weekly_revenue_target,
            'weeklyLeadTarget', updated.weekly_lead_target,
            'weeklyMeetingTarget', updated.weekly_meeting_target,
            'weeklyProposalTarget', updated.weekly_proposal_target,
            'weeklyFollowUpTarget', updated.weekly_follow_up_target
          )
        FROM updated
        CROSS JOIN previous
        RETURNING id
      )
      SELECT *
      FROM updated
    `;

    const row = (rows as unknown as SettingsRow[])[0];

    if (!row) {
      return errorResponse("Championship settings have not been initialized.", 409);
    }

    return NextResponse.json({
      success: true,
      settings: mapSettings(row),
    });
  } catch (error) {
    const safeError = error as { name?: string; code?: string };

    console.error("Sales settings update failed:", {
      name: safeError?.name,
      code: safeError?.code,
    });

    return errorResponse("Unable to update championship settings.", 500);
  }
}
