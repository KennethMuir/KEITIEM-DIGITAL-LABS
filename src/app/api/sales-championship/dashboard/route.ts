import { NextResponse } from "next/server";
import { unstable_rethrow } from "next/navigation";
import { getSalesDatabase } from "@/lib/sales-championship/db";
import { getCurrentSalesUser } from "@/lib/sales-championship/current-user";

type Row = Record<string, unknown>;

function dateOnly(value: unknown): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  return String(value ?? "").slice(0, 10);
}

function numeric(value: unknown): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function errorResponse(message: string, status: number) {
  return NextResponse.json(
    { success: false, message },
    { status }
  );
}

export async function GET() {
  try {
    const user = await getCurrentSalesUser();

    if (!user) {
      return errorResponse("Authentication required.", 401);
    }

    const sql = getSalesDatabase();
    const isManager = user.role === "manager";
    const associateId = user.associateId;

    if (!isManager && !associateId) {
      return errorResponse("Associate assignment required.", 403);
    }

    // Initialize defaults once. Existing manager settings are never overwritten.
    await sql`
      INSERT INTO sales_championship_settings (
        singleton,
        start_date,
        duration,
        commission_rate,
        weekly_revenue_target,
        weekly_lead_target,
        weekly_meeting_target,
        weekly_proposal_target,
        weekly_follow_up_target
      )
      VALUES (
        TRUE,
        CURRENT_DATE,
        90,
        10,
        100000,
        10,
        5,
        4,
        10
      )
      ON CONFLICT (singleton) DO NOTHING
    `;

    const [
      associateRows,
      leadRows,
      reportRows,
      paymentRows,
      bonusRows,
      settingRows,
    ] = await Promise.all([
      sql`
        SELECT
          a.associate_id,
          a.display_name,
          a.active,
          u.email
        FROM sales_championship_associates AS a
        INNER JOIN sales_championship_users AS u
          ON u.id = a.user_id
        WHERE ${isManager} OR a.associate_id = ${associateId}
        ORDER BY a.display_name ASC
      `,
      sql`
        SELECT
          id,
          associate_id,
          client,
          contact,
          service,
          value,
          stage,
          created_at
        FROM sales_championship_leads
        WHERE ${isManager} OR associate_id = ${associateId}
        ORDER BY inserted_at DESC
      `,
      sql`
        SELECT
          id,
          associate_id,
          report_date,
          leads,
          meetings,
          proposals,
          follow_ups,
          revenue,
          professionalism,
          notes
        FROM sales_championship_reports
        WHERE ${isManager} OR associate_id = ${associateId}
        ORDER BY report_date DESC, created_at DESC
      `,
      sql`
        SELECT
          p.id,
          p.lead_id,
          p.amount,
          p.payment_date,
          p.reference
        FROM sales_championship_payments AS p
        INNER JOIN sales_championship_leads AS l
          ON l.id = p.lead_id
        WHERE ${isManager} OR l.associate_id = ${associateId}
        ORDER BY p.payment_date DESC, p.created_at DESC
      `,
      sql`
        SELECT
          id,
          associate_id,
          month_start,
          amount,
          reason
        FROM sales_championship_bonuses
        WHERE ${isManager} OR associate_id = ${associateId}
        ORDER BY month_start DESC, created_at DESC
      `,
      sql`
        SELECT
          start_date,
          duration,
          commission_rate,
          weekly_revenue_target,
          weekly_lead_target,
          weekly_meeting_target,
          weekly_proposal_target,
          weekly_follow_up_target
        FROM sales_championship_settings
        WHERE singleton = TRUE
        LIMIT 1
      `,
    ]);

    const associates = (associateRows as unknown as Row[]).map((row) => ({
      id: String(row.associate_id),
      name: String(row.display_name),
      email: String(row.email),
      active: Boolean(row.active),
    }));

    const leads = (leadRows as unknown as Row[]).map((row) => ({
      id: String(row.id),
      associateId: String(row.associate_id),
      client: String(row.client),
      contact: String(row.contact),
      service: String(row.service),
      value: numeric(row.value),
      stage: String(row.stage),
      createdAt: dateOnly(row.created_at),
    }));

    const reports = (reportRows as unknown as Row[]).map((row) => ({
      id: String(row.id),
      associateId: String(row.associate_id),
      date: dateOnly(row.report_date),
      leads: numeric(row.leads),
      meetings: numeric(row.meetings),
      proposals: numeric(row.proposals),
      followUps: numeric(row.follow_ups),
      revenue: numeric(row.revenue),
      professionalism: numeric(row.professionalism),
      notes: String(row.notes),
    }));

    const payments = (paymentRows as unknown as Row[]).map((row) => ({
      id: String(row.id),
      leadId: String(row.lead_id),
      amount: numeric(row.amount),
      date: dateOnly(row.payment_date),
      reference: String(row.reference),
    }));

    const bonuses = (bonusRows as unknown as Row[]).map((row) => ({
      id: String(row.id),
      associateId: String(row.associate_id),
      month: dateOnly(row.month_start).slice(0, 7),
      amount: numeric(row.amount),
      reason: String(row.reason),
    }));

    const setting = (settingRows as unknown as Row[])[0];

    if (!setting) {
      throw new Error("Championship settings could not be initialized.");
    }

    return NextResponse.json({
      success: true,
      role: user.role,
      currentAssociateId: user.associateId,
      store: {
        associates,
        leads,
        reports,
        payments,
        bonuses,
        settings: {
          startDate: dateOnly(setting.start_date),
          duration: numeric(setting.duration),
          commissionRate: numeric(setting.commission_rate),
          weeklyRevenueTarget: numeric(setting.weekly_revenue_target),
          weeklyLeadTarget: numeric(setting.weekly_lead_target),
          weeklyMeetingTarget: numeric(setting.weekly_meeting_target),
          weeklyProposalTarget: numeric(setting.weekly_proposal_target),
          weeklyFollowUpTarget: numeric(setting.weekly_follow_up_target),
        },
      },
    });
  } catch (error) {
    unstable_rethrow(error);
    const safeError = error as {
      name?: string;
      code?: string;
      message?: string;
    };

    console.error("Sales dashboard data request failed:", {
      name: safeError?.name ?? "UnknownError",
      code: safeError?.code ?? null,
      message: safeError?.message ?? "No error message available.",
    });

    return errorResponse(
      "Unable to load championship data.",
      500
    );
  }
}
