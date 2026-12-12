
"use client";
import LogoutButton from "@/app/sales-championship/logout-button";
import { useRouter } from "next/navigation";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  Award,
  BarChart3,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  Download,
  Flag,
  LayoutDashboard,
  Plus,
  RefreshCw,
  Save,
  Settings,
  Trash2,
  Trophy,
  Users,
  UserPlus,
  Wallet,
} from "lucide-react";

type Associate = {
  id: string;
  name: string;
  email: string;
  active: boolean;
};

type Lead = {
  id: string;
  associateId: string;
  client: string;
  contact: string;
  service: string;
  value: number;
  stage: "New" | "Contacted" | "Meeting" | "Proposal" | "Won" | "Lost";
  createdAt: string;
};

type Report = {
  id: string;
  associateId: string;
  date: string;
  leads: number;
  meetings: number;
  proposals: number;
  followUps: number;
  revenue: number;
  professionalism: number;
  notes: string;
};

type Payment = {
  id: string;
  leadId: string;
  amount: number;
  date: string;
  reference: string;
};

type Bonus = {
  id: string;
  associateId: string;
  month: string;
  amount: number;
  reason: string;
};

type SettingsData = {
  startDate: string;
  duration: number;
  commissionRate: number;
  weeklyRevenueTarget: number;
  weeklyLeadTarget: number;
  weeklyMeetingTarget: number;
  weeklyProposalTarget: number;
  weeklyFollowUpTarget: number;
};

type Store = {
  associates: Associate[];
  leads: Lead[];
  reports: Report[];
  payments: Payment[];
  bonuses: Bonus[];
  settings: SettingsData;
};


const money = (amount: number) =>
  new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const today = () => new Date().toISOString().slice(0, 10);


const initialStore: Store = {
  associates: [],
  leads: [],
  reports: [],
  payments: [],
  bonuses: [],
  settings: {
    startDate: today(),
    duration: 90,
    commissionRate: 10,
    weeklyRevenueTarget: 100000,
    weeklyLeadTarget: 10,
    weeklyMeetingTarget: 5,
    weeklyProposalTarget: 4,
    weeklyFollowUpTarget: 10,
  },
};

const prizeTier = (score: number) => {
  if (score >= 95) return { multiplier: 2.5, prize: 25000, label: "Elite" };
  if (score >= 90) return { multiplier: 2, prize: 20000, label: "Outstanding" };
  if (score >= 85) return { multiplier: 1.5, prize: 15000, label: "Excellent" };
  if (score >= 80) return { multiplier: 1.25, prize: 12500, label: "Strong" };
  if (score >= 70) return { multiplier: 1, prize: 10000, label: "Qualified" };
  return { multiplier: 0, prize: 0, label: "Not eligible" };
};

const milestoneBonus = (clients: number) => {
  if (clients >= 3) return 5000;
  if (clients === 2) return 2500;
  if (clients === 1) return 1000;
  return 0;
};

const weekStart = (date: string) => {
  const d = new Date(`${date}T00:00:00`);
  const day = d.getDay();
  d.setDate(d.getDate() - (day === 0 ? 6 : day - 1));
  return d.toISOString().slice(0, 10);
};

const scoreFor = (associateId: string, store: Store) => {
  const reports = store.reports.filter((r) => r.associateId === associateId);
  const leads = store.leads.filter((l) => l.associateId === associateId);
  const payments = store.payments.filter((p) =>
    leads.some((l) => l.id === p.leadId)
  );

  const revenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const won = leads.filter((l) => l.stage === "Won").length;
  const weeks = new Set(reports.map((r) => weekStart(r.date)));

  const weeklyScores = [...weeks].map((week) => {
    const entries = reports.filter((r) => weekStart(r.date) === week);
    const weekRevenue = payments
      .filter((p) => {
        const lead = leads.find((l) => l.id === p.leadId);
        return lead && weekStart(p.date) === week;
      })
      .reduce((sum, p) => sum + p.amount, 0);

    const total = (key: "leads" | "meetings" | "proposals" | "followUps") =>
      entries.reduce((sum, r) => sum + r[key], 0);

    const capped = (actual: number, target: number) =>
      Math.min(100, (actual / Math.max(target, 1)) * 100);

    const s = store.settings;

    return (
      capped(weekRevenue, s.weeklyRevenueTarget) * 0.4 +
      capped(total("leads"), s.weeklyLeadTarget) * 0.2 +
      capped(total("meetings"), s.weeklyMeetingTarget) * 0.15 +
      capped(total("proposals"), s.weeklyProposalTarget) * 0.1 +
      capped(total("followUps"), s.weeklyFollowUpTarget) * 0.1 +
      (entries.reduce((sum, r) => sum + r.professionalism, 0) /
        Math.max(entries.length, 1)) *
        1
    );
  });

  const score = weeklyScores.length
    ? Math.min(
        100,
        weeklyScores.reduce((sum, value) => sum + value, 0) /
          weeklyScores.length
      )
    : 0;

  const clientIds = new Set(
    payments
      .map((p) => leads.find((l) => l.id === p.leadId)?.id)
      .filter(Boolean)
  );

  return {
    revenue,
    commission: revenue * (store.settings.commissionRate / 100),
    won,
    clients: clientIds.size,
    score,
    bonus: milestoneBonus(clientIds.size),
    weeklyReports: reports.length,
  };
};

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}
    >
      {children}
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
      {children}
    </label>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <div>
      <Label>{label}</Label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

export default function SalesChampionshipPage() {
  const router = useRouter();
  const [store, setStore] = useState<Store>(initialStore);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [tab, setTab] = useState("Overview");
  const [selectedAssociate, setSelectedAssociate] = useState("all");
  const [todayDate] = useState(today);
  const [settingsDraft, setSettingsDraft] = useState<SettingsData>(initialStore.settings);

  const [leadForm, setLeadForm] = useState({
    associateId: "",
    client: "",
    contact: "",
    service: "Website Development",
    value: "",
  });

  const [reportForm, setReportForm] = useState(() => ({
    associateId: "",
    date: todayDate,
    leads: "0",
    meetings: "0",
    proposals: "0",
    followUps: "0",
    revenue: "0",
    professionalism: "4",
    notes: "",
  }));

  const [paymentForm, setPaymentForm] = useState(() => ({
    leadId: "",
    amount: "",
    date: todayDate,
    reference: "",
  }));

  const [bonusForm, setBonusForm] = useState(() => ({
    associateId: "",
    month: todayDate.slice(0, 7),
    amount: "2000",
    reason: "Exceptional monthly performance",
  }));

  const apiRequest = useCallback(async <T,>(
    path: string,
    method = "GET",
    body?: unknown
  ): Promise<T> => {
    const response = await fetch(path, {
      method,
      credentials: "same-origin",
      headers: body === undefined
        ? { Accept: "application/json" }
        : {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });

    const result = await response.json().catch(() => null);

    if (!response.ok || !result?.success) {
      throw new Error(
        typeof result?.message === "string"
          ? result.message
          : "The server could not complete this request."
      );
    }

    return result as T;
  }, []);

  const refreshDashboard = useCallback(async () => {
    const result = await apiRequest<{
      success: true;
      store: Store;
    }>("/api/sales-championship/dashboard");

    if (!result.store) {
      throw new Error("The dashboard response did not contain championship data.");
    }

    setStore(result.store);
    setSettingsDraft(result.store.settings);
  }, [apiRequest]);

  const loadDashboard = useCallback(async () => {

    try {
      await refreshDashboard();
    } catch (error) {
      console.error("Sales Championship dashboard load failed:", error);
      setLoadError(
        error instanceof Error
          ? error.message
          : "Unable to load the dashboard. Please try again."
      );
    } finally {
      setLoaded(true);
    }
  }, [refreshDashboard]);



  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadDashboard();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [loadDashboard]);
  const updateSettings = (key: keyof SettingsData, value: string) => {
    setSettingsDraft((current) => ({
      ...current,
      [key]: key === "startDate" ? value : Number(value),
    }));
  };

  const saveSettings = async () => {
    try {
      const result = await apiRequest<{ settings: SettingsData }>(
        "/api/sales-championship/settings",
        "PATCH",
        settingsDraft
      );

      if (!result.settings) {
        throw new Error("The server did not return the saved settings.");
      }

      setStore((current) => ({
        ...current,
        settings: result.settings,
      }));

      setSettingsDraft(result.settings);
      alert("Programme settings saved.");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to save programme settings."
      );
    }
  };

  const addLead = async () => {
    if (!leadForm.client.trim() || !leadForm.contact.trim()) {
      alert("Enter the client name and contact details.");
      return;
    }

    try {
      await apiRequest(
        "/api/sales-championship/leads",
        "POST",
        {
          associateId: leadForm.associateId,
          client: leadForm.client.trim(),
          contact: leadForm.contact.trim(),
          service: leadForm.service,
          value: Number(leadForm.value) || 0,
        }
      );

      await refreshDashboard();

      setLeadForm((current) => ({
        ...current,
        client: "",
        contact: "",
        value: "",
      }));

      alert("Lead saved.");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to save the lead."
      );
    }
  };

  const addReport = async () => {
    if (!reportForm.associateId || !reportForm.date) {
      alert("Select an associate and report date.");
      return;
    }

    try {
      await apiRequest(
        "/api/sales-championship/reports",
        "POST",
        {
          associateId: reportForm.associateId,
          date: reportForm.date,
          leads: Number(reportForm.leads) || 0,
          meetings: Number(reportForm.meetings) || 0,
          proposals: Number(reportForm.proposals) || 0,
          followUps: Number(reportForm.followUps) || 0,
          revenue: Number(reportForm.revenue) || 0,
          professionalism: Number(reportForm.professionalism) || 0,
          notes: reportForm.notes.trim(),
        }
      );

      await refreshDashboard();

      setReportForm((current) => ({
        ...current,
        leads: "0",
        meetings: "0",
        proposals: "0",
        followUps: "0",
        revenue: "0",
        notes: "",
      }));

      alert("Daily report saved.");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to save the daily report."
      );
    }
  };

  const addPayment = async () => {
    if (!paymentForm.leadId || Number(paymentForm.amount) <= 0) {
      alert("Select a lead and enter a valid payment amount.");
      return;
    }

    try {
      await apiRequest(
        "/api/sales-championship/payments",
        "POST",
        {
          leadId: paymentForm.leadId,
          amount: Number(paymentForm.amount),
          date: paymentForm.date,
          reference: paymentForm.reference.trim(),
        }
      );

      await refreshDashboard();

      setPaymentForm({
        leadId: "",
        amount: "",
        date: today(),
        reference: "",
      });

      alert("Payment recorded.");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to record the payment."
      );
    }
  };

  const addBonus = async () => {
    if (
      !bonusForm.associateId ||
      Number(bonusForm.amount) <= 0 ||
      !bonusForm.reason.trim()
    ) {
      alert("Select an associate and enter a valid bonus amount and reason.");
      return;
    }

    try {
      await apiRequest(
        "/api/sales-championship/bonuses",
        "POST",
        {
          associateId: bonusForm.associateId,
          month: bonusForm.month,
          amount: Number(bonusForm.amount),
          reason: bonusForm.reason.trim(),
        }
      );

      await refreshDashboard();
      alert("Monthly bonus recorded.");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to record the bonus."
      );
    }
  };

  const updateLeadStage = async (
    id: string,
    stage: Lead["stage"]
  ) => {
    try {
      await apiRequest(
        "/api/sales-championship/leads",
        "PATCH",
        { id, stage }
      );

      await refreshDashboard();
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to update the lead."
      );
    }
  };

  const deleteRecord = async (
    collection: "leads" | "reports" | "payments" | "bonuses",
    id: string
  ) => {
    if (!confirm("Delete this record? This cannot be undone.")) {
      return;
    }

    const endpoints = {
      leads: "/api/sales-championship/leads",
      reports: "/api/sales-championship/reports",
      payments: "/api/sales-championship/payments",
      bonuses: "/api/sales-championship/bonuses",
    } as const;

    try {
      await apiRequest(endpoints[collection], "DELETE", { id });
      await refreshDashboard();
      alert("Record deleted.");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to delete this record."
      );
    }
  };

  const updateAssociateStatus = async (
    associateId: string,
    active: boolean
  ) => {
    try {
      await apiRequest(
        "/api/sales-championship/associates",
        "PATCH",
        { associateId, active }
      );

      await refreshDashboard();

      alert(
        active
          ? "Associate reactivated."
          : "Associate marked inactive."
      );
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to update associate status."
      );
    }
  };
  const stats = useMemo(
    () =>
      store.associates.map((associate) => ({
        associate,
        ...scoreFor(associate.id, store),
      })),
    [store]
  );

  const leaderboard = stats.filter((item) => item.associate.active).sort(
    (a, b) =>
      b.score - a.score ||
      b.revenue - a.revenue ||
      b.won - a.won
  );

  const totalRevenue = stats.reduce((sum, a) => sum + a.revenue, 0);
  const totalCommission = stats.reduce((sum, a) => sum + a.commission, 0);
  const totalLeads = store.leads.length;
  const totalWon = store.leads.filter((l) => l.stage === "Won").length;

  const totalPayments = store.payments.reduce((sum, p) => sum + p.amount, 0);

  const elapsedDays = Math.max(
    0,
    Math.floor(
      (new Date(`${todayDate}T00:00:00`).getTime() -
        new Date(`${store.settings.startDate}T00:00:00`).getTime()) /
        86400000
    )
  );

  const remainingDays = Math.max(
    0,
    store.settings.duration - elapsedDays
  );

  const winner = leaderboard[0];
  const winnerPrize = winner && winner.score >= 70
    ? prizeTier(winner.score).prize
    : 0;

  const filteredLeads =
    selectedAssociate === "all"
      ? store.leads
      : store.leads.filter((l) => l.associateId === selectedAssociate);

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "keitiem-sales-championship-backup.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportCSV = () => {
    const rows = [
      ["Associate", "Revenue", "Commission", "Won Clients", "Score", "Milestone Bonus"],
      ...stats.map((item) => [
        item.associate.name,
        item.revenue,
        item.commission,
        item.won,
        item.score.toFixed(2),
        item.bonus,
      ]),
    ];

    const csv = rows.map((row) =>
      row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "keitiem-sales-championship-leaderboard.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const nav = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Leaderboard", icon: Trophy },
    { label: "Associates", icon: Users },
    { label: "Applications", icon: UserPlus },
    { label: "Leads", icon: BriefcaseBusiness },
    { label: "Daily Reports", icon: CalendarDays },
    { label: "Payments", icon: Wallet },
    { label: "Bonuses", icon: Award },
    { label: "Settings", icon: Settings },
  ];

  const handleNavigation = (label: string) => {
    if (label === "Applications") {
      router.push("/sales-championship/approvals");
      return;
    }
    setTab(label);
  };

  if (!loaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-sm font-semibold text-slate-500">
          Loading championship dashboard...
        </div>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
        <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="text-lg font-black text-slate-900">
            Dashboard unavailable
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {loadError}
          </p>
          <button
            type="button"
            onClick={() => {
              setLoaded(false);
              setLoadError(null);
              void loadDashboard();
            }}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#245BDB] px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            <RefreshCw size={16} />
            Try again
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F6F8FC] text-[#10172A]">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 flex-col bg-[#10172A] p-5 text-white lg:flex">
          <div className="mb-10">
            <div className="text-lg font-black tracking-tight">
              KEITIEM<span className="text-[#19C6A0]">.</span>
            </div>
            <div className="mt-1 text-xs font-medium tracking-[0.2em] text-slate-400">
              DIGITAL LABS
            </div>
          </div>

          <div className="mb-5 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Programme
            </div>
            <div className="mt-2 text-sm font-bold">
              Sales Championship
            </div>
            <div className="mt-1 text-xs text-slate-400">
              90-day performance challenge
            </div>
          </div>

          <nav className="space-y-1">
            {nav.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => handleNavigation(label)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                  tab === label
                    ? "bg-[#245BDB] text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={17} />
                {label}
              </button>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-gradient-to-br from-[#245BDB] to-[#8067F5] p-4">
            <Flag size={20} />
            <div className="mt-3 text-sm font-bold">The finish line</div>
            <div className="mt-1 text-xs text-white/80">
              {remainingDays} days remaining
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-[#19C6A0]"
                style={{
                  width: `${Math.min(
                    100,
                    (elapsedDays / store.settings.duration) * 100
                  )}%`,
                }}
              />
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur md:px-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                KEITIEM DIGITAL LABS
              </div>
              <h1 className="mt-1 text-xl font-black tracking-tight">
                {tab}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <div className="rounded-xl bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
                <span className="mr-1 inline-block h-2 w-2 rounded-full bg-green-500" />
                {remainingDays} days left
              </div>
              <button
                onClick={exportJSON}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold hover:bg-slate-50"
              >
                <Download size={15} />
                Backup
              </button>
              <LogoutButton className="[&_button]:border-slate-200 [&_button]:text-slate-700 [&_button]:hover:bg-slate-50" />
            </div>
          </header>

          <div className="border-b border-slate-200 bg-white px-4 py-2 lg:hidden">
            <div className="flex gap-2 overflow-x-auto">
              {nav.map(({ label }) => (
                <button
                  key={label}
                  onClick={() => handleNavigation(label)}
                  className={`shrink-0 rounded-lg px-3 py-2 text-xs font-bold ${
                    tab === label
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mx-auto max-w-7xl space-y-6 p-4 md:p-8">
            {tab === "Overview" && (
              <>
                <div className="rounded-3xl bg-gradient-to-r from-[#10172A] via-[#1D3470] to-[#245BDB] p-6 text-white md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-5">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-[0.25em] text-blue-200">
                        90-DAY SALES CHAMPIONSHIP
                      </div>
                      <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight md:text-4xl">
                        Performance creates opportunity.
                      </h2>
                      <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
                        Track commercial results, build client relationships
                        and compete for the championship prize.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
                      <Trophy size={28} className="text-[#19C6A0]" />
                      <div className="mt-3 text-xs text-blue-100">
                        Current prize pool
                      </div>
                      <div className="mt-1 text-3xl font-black">
                        {money(25000)}
                      </div>
                      <div className="mt-1 text-xs text-blue-100">
                        Maximum winner prize
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    {
                      label: "Collected revenue",
                      value: money(totalRevenue),
                      icon: CircleDollarSign,
                      color: "text-blue-600 bg-blue-50",
                    },
                    {
                      label: "Potential commissions",
                      value: money(totalCommission),
                      icon: Wallet,
                      color: "text-violet-600 bg-violet-50",
                    },
                    {
                      label: "Total leads",
                      value: totalLeads,
                      icon: Users,
                      color: "text-emerald-600 bg-emerald-50",
                    },
                    {
                      label: "Won opportunities",
                      value: totalWon,
                      icon: CheckCircle2,
                      color: "text-amber-600 bg-amber-50",
                    },
                  ].map((item) => (
                    <Card key={item.label}>
                      <div className="flex items-center justify-between">
                        <div className={`rounded-xl p-3 ${item.color}`}>
                          <item.icon size={20} />
                        </div>
                        <Activity size={16} className="text-slate-300" />
                      </div>
                      <div className="mt-4 text-xs font-semibold text-slate-500">
                        {item.label}
                      </div>
                      <div className="mt-1 text-2xl font-black tracking-tight">
                        {item.value}
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="grid gap-6 xl:grid-cols-3">
                  <Card className="xl:col-span-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-black">Championship leaderboard</h3>
                        <p className="mt-1 text-xs text-slate-500">
                          Current cumulative performance
                        </p>
                      </div>
                      <button
                        onClick={() => setTab("Leaderboard")}
                        className="text-xs font-bold text-blue-600"
                      >
                        View full leaderboard →
                      </button>
                    </div>

                    <div className="mt-5 space-y-4">
                      {leaderboard.map((item, index) => (
                        <div key={item.associate.id}>
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black ${
                                index === 0
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {index + 1}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm font-bold">
                                {item.associate.name}
                              </div>
                              <div className="mt-0.5 text-xs text-slate-500">
                                {money(item.revenue)} revenue
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-black">
                                {item.score.toFixed(1)}
                              </div>
                              <div className="text-[10px] text-slate-400">
                                POINTS
                              </div>
                            </div>
                          </div>
                          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#245BDB] to-[#19C6A0]"
                              style={{ width: `${item.score}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card>
                    <h3 className="font-black">Programme snapshot</h3>
                    <div className="mt-5 space-y-5">
                      <div>
                        <div className="text-xs text-slate-500">
                          Programme start
                        </div>
                        <div className="mt-1 font-bold">
                          {store.settings.startDate}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">
                          Duration
                        </div>
                        <div className="mt-1 font-bold">
                          {store.settings.duration} days
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">
                          Time elapsed
                        </div>
                        <div className="mt-1 font-bold">
                          {Math.min(elapsedDays, store.settings.duration)} days
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">
                          Time remaining
                        </div>
                        <div className="mt-1 text-2xl font-black text-blue-600">
                          {remainingDays} days
                        </div>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-3">
                        <div className="text-xs text-slate-500">
                          Recorded client payments
                        </div>
                        <div className="mt-1 text-lg font-black">
                          {money(totalPayments)}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>

                <Card>
                  <h3 className="font-black">Quick actions</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {[
                      ["Register a lead", "Leads"],
                      ["Submit daily report", "Daily Reports"],
                      ["Record client payment", "Payments"],
                    ].map(([label, destination]) => (
                      <button
                        key={label}
                        onClick={() => setTab(destination)}
                        className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-left text-sm font-bold transition hover:border-blue-300 hover:bg-blue-50"
                      >
                        {label}
                        <Plus size={17} className="text-blue-600" />
                      </button>
                    ))}
                  </div>
                </Card>
              </>
            )}

            {tab === "Leaderboard" && (
              <>
                <Card>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-black">
                        Official performance standings
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        Rankings are recalculated from recorded activity and payments.
                      </p>
                    </div>
                    <button
                      onClick={exportCSV}
                      className="flex items-center gap-2 rounded-xl bg-[#245BDB] px-4 py-2.5 text-xs font-bold text-white"
                    >
                      <Download size={15} />
                      Export CSV
                    </button>
                  </div>

                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[700px] text-left text-sm">
                      <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                        <tr>
                          <th className="p-3">Rank</th>
                          <th className="p-3">Associate</th>
                          <th className="p-3">Revenue</th>
                          <th className="p-3">Commission</th>
                          <th className="p-3">Won</th>
                          <th className="p-3">Score</th>
                          <th className="p-3">Prize tier</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leaderboard.length === 0 && (
                          <tr>
                            <td
                              colSpan={7}
                              className="p-8 text-center text-sm text-slate-500"
                            >
                              No approved associates yet. Participants will appear here after they register and receive manager approval.
                            </td>
                          </tr>
                        )}
                        {leaderboard.map((item, index) => (
                          <tr key={item.associate.id} className="border-b border-slate-100">
                            <td className="p-3 font-black">#{index + 1}</td>
                            <td className="p-3 font-bold">{item.associate.name}</td>
                            <td className="p-3">{money(item.revenue)}</td>
                            <td className="p-3">{money(item.commission)}</td>
                            <td className="p-3">{item.won}</td>
                            <td className="p-3 font-black">{item.score.toFixed(1)}</td>
                            <td className="p-3">
                              <span className="rounded-lg bg-blue-50 px-2 py-1 text-xs font-bold text-blue-700">
                                {prizeTier(item.score).label}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>

                <Card>
                  <div className="flex items-center gap-3">
                    <Trophy className="text-amber-500" size={25} />
                    <div>
                      <h3 className="font-black">Current championship leader</h3>
                      <p className="text-xs text-slate-500">
                        Subject to final verification and programme rules
                      </p>
                    </div>
                  </div>
                  {winner && (
                    <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <div className="text-2xl font-black">
                          {winner.associate.name}
                        </div>
                        <div className="mt-1 text-sm text-slate-500">
                          {winner.score.toFixed(1)} performance points
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-500">
                          Indicative prize
                        </div>
                        <div className="text-2xl font-black text-blue-600">
                          {money(winnerPrize)}
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              </>
            )}

            {tab === "Associates" && (
              <div className="grid gap-4 md:grid-cols-2">
                {store.associates.map((associate) => {
                  const item = stats.find(
                    (s) => s.associate.id === associate.id
                  )!;

                  return (
                    <Card key={associate.id}>
                      <div className="flex items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                          <Users size={23} />
                        </div>
                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                          {associate.active ? "Active" : "Inactive"}
                        </span>
                      </div>

                      <div className="mt-4 rounded-xl bg-slate-50 p-3">
                        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Associate name</div>
                        <div className="mt-1 text-sm font-bold text-slate-900">{associate.name}</div>
                        <div className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Email address</div>
                        <div className="mt-1 break-all text-sm text-slate-700">{associate.email}</div>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-slate-50 p-3">
                          <div className="text-xs text-slate-500">Revenue</div>
                          <div className="mt-1 font-black">
                            {money(item.revenue)}
                          </div>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-3">
                          <div className="text-xs text-slate-500">Score</div>
                          <div className="mt-1 font-black">
                            {item.score.toFixed(1)}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => updateAssociateStatus(associate.id, !associate.active)}
                        className="mt-4 w-full rounded-xl border border-slate-200 py-2.5 text-xs font-bold hover:bg-slate-50"
                      >
                        {associate.active ? "Mark inactive" : "Reactivate associate"}
                      </button>
                    </Card>
                  );
                })}
              </div>
            )}

            {tab === "Leads" && (
              <>
                <Card>
                  <h3 className="font-black">Register a new prospect</h3>
                  <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    <Select
                      label="Sales associate"
                      value={leadForm.associateId}
                      onChange={(value) =>
                        setLeadForm({ ...leadForm, associateId: value })
                      }
                      options={store.associates.filter((a) => a.active).map((a) => a.id)}
                    />
                    <Input
                      label="Client / organisation"
                      value={leadForm.client}
                      onChange={(value) =>
                        setLeadForm({ ...leadForm, client: value })
                      }
                      placeholder="Client name"
                    />
                    <Input
                      label="Contact information"
                      value={leadForm.contact}
                      onChange={(value) =>
                        setLeadForm({ ...leadForm, contact: value })
                      }
                      placeholder="Phone or email"
                    />
                    <Select
                      label="Service interest"
                      value={leadForm.service}
                      onChange={(value) =>
                        setLeadForm({ ...leadForm, service: value })
                      }
                      options={[
                        "Website Development",
                        "E-Commerce",
                        "Custom Software",
                        "SaaS Development",
                        "Digital Transformation",
                        "Other",
                      ]}
                    />
                    <Input
                      label="Estimated opportunity value (KES)"
                      value={leadForm.value}
                      onChange={(value) =>
                        setLeadForm({ ...leadForm, value })
                      }
                      type="number"
                    />
                  </div>
                  <button
                    onClick={addLead}
                    className="mt-5 flex items-center gap-2 rounded-xl bg-[#245BDB] px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
                  >
                    <Plus size={17} />
                    Register lead
                  </button>
                </Card>

                <Card>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-black">Sales pipeline</h3>
                    <select
                      value={selectedAssociate}
                      onChange={(e) => setSelectedAssociate(e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    >
                      <option value="all">All associates</option>
                      {store.associates.map((a) => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left text-sm">
                      <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                        <tr>
                          <th className="p-3">Client</th>
                          <th className="p-3">Associate</th>
                          <th className="p-3">Service</th>
                          <th className="p-3">Est. value</th>
                          <th className="p-3">Stage</th>
                          <th className="p-3">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredLeads.map((lead) => (
                          <tr key={lead.id} className="border-b border-slate-100">
                            <td className="p-3">
                              <div className="font-bold">{lead.client}</div>
                              <div className="text-xs text-slate-500">{lead.contact}</div>
                            </td>
                            <td className="p-3">
                              {store.associates.find(
                                (a) => a.id === lead.associateId
                              )?.name}
                            </td>
                            <td className="p-3">{lead.service}</td>
                            <td className="p-3">{money(lead.value)}</td>
                            <td className="p-3">
                              <select
                                value={lead.stage}
                                onChange={(e) =>
                                  updateLeadStage(
                                    lead.id,
                                    e.target.value as Lead["stage"]
                                  )
                                }
                                className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs"
                              >
                                {["New", "Contacted", "Meeting", "Proposal", "Won", "Lost"].map(
                                  (stage) => <option key={stage}>{stage}</option>
                                )}
                              </select>
                            </td>
                            <td className="p-3">
                              <button
                                onClick={() => deleteRecord("leads", lead.id)}
                                className="text-red-500 hover:text-red-700"
                                aria-label="Delete lead"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {filteredLeads.length === 0 && (
                      <p className="py-8 text-center text-sm text-slate-400">
                        No leads have been registered yet.
                      </p>
                    )}
                  </div>
                </Card>
              </>
            )}

            {tab === "Daily Reports" && (
              <>
                <Card>
                  <h3 className="font-black">Submit daily activity report</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Enter measurable sales activity for one associate and one day.
                  </p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <Select
                      label="Associate"
                      value={reportForm.associateId}
                      onChange={(value) =>
                        setReportForm({ ...reportForm, associateId: value })
                      }
                      options={store.associates.filter((a) => a.active).map((a) => a.id)}
                    />
                    <Input
                      label="Report date"
                      value={reportForm.date}
                      onChange={(value) =>
                        setReportForm({ ...reportForm, date: value })
                      }
                      type="date"
                    />
                    {([
                      ["New qualified leads", "leads"],
                      ["Meetings booked / attended", "meetings"],
                      ["Proposals submitted", "proposals"],
                      ["Follow-ups completed", "followUps"],
                      ["Revenue received (KES)", "revenue"],
                      ["Professionalism rating (0–5)", "professionalism"],
                    ] as const).map(([label, key]) => (
                      <Input
                        key={key}
                        label={label}
                        value={reportForm[key]}
                        onChange={(value) =>
                          setReportForm({ ...reportForm, [key]: value })
                        }
                        type="number"
                      />
                    ))}
                  </div>
                  <div className="mt-4">
                    <Input
                      label="Notes / daily highlights"
                      value={reportForm.notes}
                      onChange={(value) =>
                        setReportForm({ ...reportForm, notes: value })
                      }
                      placeholder="Summarise important activity, outcomes and blockers."
                    />
                  </div>
                  <button
                    onClick={addReport}
                    className="mt-5 flex items-center gap-2 rounded-xl bg-[#245BDB] px-5 py-3 text-sm font-bold text-white"
                  >
                    <Save size={16} />
                    Save daily report
                  </button>
                </Card>

                <Card>
                  <h3 className="font-black">Submitted reports</h3>
                  <div className="mt-4 space-y-3">
                    {store.reports.map((report) => (
                      <div
                        key={report.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-4"
                      >
                        <div>
                          <div className="font-bold">
                            {store.associates.find(
                              (a) => a.id === report.associateId
                            )?.name}
                          </div>
                          <div className="mt-1 text-xs text-slate-500">
                            {report.date} · {report.leads} leads · {report.meetings} meetings · {report.proposals} proposals
                          </div>
                          {report.notes && (
                            <p className="mt-2 text-xs text-slate-600">
                              {report.notes}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => deleteRecord("reports", report.id)}
                          className="text-red-500"
                          aria-label="Delete report"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    ))}
                    {store.reports.length === 0 && (
                      <p className="py-6 text-center text-sm text-slate-400">
                        No reports submitted yet.
                      </p>
                    )}
                  </div>
                </Card>
              </>
            )}

            {tab === "Payments" && (
              <>
                <Card>
                  <h3 className="font-black">Record client payment</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Commission is calculated on qualifying money actually received.
                  </p>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <Select
                      label="Linked lead"
                      value={paymentForm.leadId}
                      onChange={(value) =>
                        setPaymentForm({ ...paymentForm, leadId: value })
                      }
                      options={[
                        "",
                        ...store.leads
                          .filter((l) => l.stage === "Won")
                          .map((l) => l.id),
                      ]}
                    />
                    <Input
                      label="Amount received (KES)"
                      value={paymentForm.amount}
                      onChange={(value) =>
                        setPaymentForm({ ...paymentForm, amount: value })
                      }
                      type="number"
                    />
                    <Input
                      label="Payment date"
                      value={paymentForm.date}
                      onChange={(value) =>
                        setPaymentForm({ ...paymentForm, date: value })
                      }
                      type="date"
                    />
                    <Input
                      label="Transaction reference"
                      value={paymentForm.reference}
                      onChange={(value) =>
                        setPaymentForm({ ...paymentForm, reference: value })
                      }
                      placeholder="M-Pesa / bank reference"
                    />
                  </div>
                  <button
                    onClick={addPayment}
                    className="mt-5 flex items-center gap-2 rounded-xl bg-[#245BDB] px-5 py-3 text-sm font-bold text-white"
                  >
                    <Plus size={17} />
                    Record payment
                  </button>
                </Card>

                <Card>
                  <h3 className="font-black">Payment register</h3>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[600px] text-left text-sm">
                      <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                        <tr>
                          <th className="p-3">Date</th>
                          <th className="p-3">Client</th>
                          <th className="p-3">Associate</th>
                          <th className="p-3">Amount</th>
                          <th className="p-3">Commission</th>
                          <th className="p-3">Reference</th>
                          <th className="p-3">Delete</th>
                        </tr>
                      </thead>
                      <tbody>
                        {store.payments.map((payment) => {
                          const lead = store.leads.find(
                            (l) => l.id === payment.leadId
                          );
                          const associate = store.associates.find(
                            (a) => a.id === lead?.associateId
                          );

                          return (
                            <tr key={payment.id} className="border-b border-slate-100">
                              <td className="p-3">{payment.date}</td>
                              <td className="p-3">{lead?.client ?? "Deleted lead"}</td>
                              <td className="p-3">{associate?.name ?? "—"}</td>
                              <td className="p-3 font-bold">{money(payment.amount)}</td>
                              <td className="p-3 text-emerald-700">
                                {money(payment.amount * store.settings.commissionRate / 100)}
                              </td>
                              <td className="p-3">{payment.reference || "—"}</td>
                              <td className="p-3">
                                <button
                                  onClick={() => deleteRecord("payments", payment.id)}
                                  className="text-red-500"
                                  aria-label="Delete payment"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </>
            )}

            {tab === "Bonuses" && (
              <>
                <Card>
                  <h3 className="font-black">Award exceptional performance bonus</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Manager-recorded monthly awards, separate from commissions and client milestones.
                  </p>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <Select
                      label="Associate"
                      value={bonusForm.associateId}
                      onChange={(value) =>
                        setBonusForm({ ...bonusForm, associateId: value })
                      }
                      options={store.associates.filter((a) => a.active).map((a) => a.id)}
                    />
                    <Input
                      label="Month"
                      value={bonusForm.month}
                      onChange={(value) =>
                        setBonusForm({ ...bonusForm, month: value })
                      }
                      type="month"
                    />
                    <Input
                      label="Bonus amount (KES)"
                      value={bonusForm.amount}
                      onChange={(value) =>
                        setBonusForm({ ...bonusForm, amount: value })
                      }
                      type="number"
                    />
                    <Input
                      label="Reason"
                      value={bonusForm.reason}
                      onChange={(value) =>
                        setBonusForm({ ...bonusForm, reason: value })
                      }
                    />
                  </div>
                  <button
                    onClick={addBonus}
                    className="mt-5 rounded-xl bg-[#245BDB] px-5 py-3 text-sm font-bold text-white"
                  >
                    Award bonus
                  </button>
                </Card>

                <Card>
                  <h3 className="font-black">Bonus register</h3>
                  <div className="mt-4 space-y-3">
                    {store.bonuses.map((bonus) => (
                      <div
                        key={bonus.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-4"
                      >
                        <div>
                          <div className="font-bold">
                            {store.associates.find(
                              (a) => a.id === bonus.associateId
                            )?.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            {bonus.month} · {bonus.reason}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <strong>{money(bonus.amount)}</strong>
                          <button
                            onClick={() => deleteRecord("bonuses", bonus.id)}
                            className="text-red-500"
                            aria-label="Delete bonus"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                    {store.bonuses.length === 0 && (
                      <p className="py-6 text-center text-sm text-slate-400">
                        No discretionary bonuses recorded.
                      </p>
                    )}
                  </div>
                </Card>

                <Card>
                  <h3 className="font-black">Client acquisition milestones</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {[
                      ["First paying client", "KSh 1,000"],
                      ["Second paying client", "KSh 1,500 additional"],
                      ["Third paying client", "KSh 2,500 additional"],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-xl bg-slate-50 p-4">
                        <div className="text-xs text-slate-500">{label}</div>
                        <div className="mt-2 font-black">{value}</div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    The dashboard calculates cumulative milestone entitlement:
                    KSh 1,000 after one paying client, KSh 2,500 after two,
                    and KSh 5,000 after three or more.
                  </p>
                  <div className="mt-4 space-y-2">
                    {stats.map((item) => (
                      <div
                        key={item.associate.id}
                        className="flex justify-between rounded-xl border border-slate-100 p-3 text-sm"
                      >
                        <span>{item.associate.name} · {item.clients} paying clients</span>
                        <strong>{money(item.bonus)}</strong>
                      </div>
                    ))}
                  </div>
                </Card>
              </>
            )}

            {tab === "Settings" && (
              <>
                <Card>
                  <h3 className="font-black">Programme configuration</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Edit the programme configuration and save to apply the changes.
                  </p>
                  <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    <Input
                      label="Championship start date"
                      value={settingsDraft.startDate}
                      onChange={(value) => updateSettings("startDate", value)}
                      type="date"
                    />
                    <Input
                      label="Programme duration (days)"
                      value={settingsDraft.duration}
                      onChange={(value) => updateSettings("duration", value)}
                      type="number"
                    />
                    <Input
                      label="Commission rate (%)"
                      value={settingsDraft.commissionRate}
                      onChange={(value) => updateSettings("commissionRate", value)}
                      type="number"
                    />
                    <Input
                      label="Weekly revenue target (KES)"
                      value={settingsDraft.weeklyRevenueTarget}
                      onChange={(value) => updateSettings("weeklyRevenueTarget", value)}
                      type="number"
                    />
                    <Input
                      label="Weekly qualified lead target"
                      value={settingsDraft.weeklyLeadTarget}
                      onChange={(value) => updateSettings("weeklyLeadTarget", value)}
                      type="number"
                    />
                    <Input
                      label="Weekly meeting target"
                      value={settingsDraft.weeklyMeetingTarget}
                      onChange={(value) => updateSettings("weeklyMeetingTarget", value)}
                      type="number"
                    />
                    <Input
                      label="Weekly proposal target"
                      value={settingsDraft.weeklyProposalTarget}
                      onChange={(value) => updateSettings("weeklyProposalTarget", value)}
                      type="number"
                    />
                    <Input
                      label="Weekly follow-up target"
                      value={settingsDraft.weeklyFollowUpTarget}
                      onChange={(value) => updateSettings("weeklyFollowUpTarget", value)}
                      type="number"
                    />
                  </div>
                  <div className="mt-5 flex justify-end">
                    <button
                      onClick={saveSettings}
                      className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
                    >
                      <Save size={16} />
                      Save programme settings
                    </button>
                  </div>
                </Card>

                <Card>
                  <h3 className="font-black">Championship prize structure</h3>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[450px] text-left text-sm">
                      <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                        <tr>
                          <th className="p-3">Final score</th>
                          <th className="p-3">Multiplier</th>
                          <th className="p-3">Prize</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          ["Below 70", "0×", "Not eligible"],
                          ["70–79.9", "1×", "KSh 10,000"],
                          ["80–84.9", "1.25×", "KSh 12,500"],
                          ["85–89.9", "1.5×", "KSh 15,000"],
                          ["90–94.9", "2×", "KSh 20,000"],
                          ["95+", "2.5×", "KSh 25,000"],
                        ].map((row) => (
                          <tr key={row[0]} className="border-b border-slate-100">
                            {row.map((cell) => (
                              <td key={cell} className="p-3">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>

                <Card>
                  <h3 className="font-black">Data management</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Download a backup before making significant changes.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      onClick={exportJSON}
                      className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white"
                    >
                      <Download size={16} />
                      Download JSON backup
                    </button>
                    <button
                      onClick={exportCSV}
                      className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold"
                    >
                      <BarChart3 size={16} />
                      Export leaderboard CSV
                    </button>

                  </div>
                </Card>
              </>
            )}

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 py-5 text-xs text-slate-400">
              <span>© {new Date().getFullYear()} KEITIEM DIGITAL LABS</span>
              <span>Sales Championship · Internal performance dashboard</span>
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}
