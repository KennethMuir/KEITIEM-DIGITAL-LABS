"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import LogoutButton from "@/app/sales-championship/logout-button";
import { Ban, CheckCircle2, Clock3, Mail, RefreshCw, Send, ShieldCheck, XCircle } from "lucide-react";

type Application = {
  id: string;
  email: string;
  created_at: string;
  email_verified_at: string | null;
};

type ApprovalData = {
  applications: Application[];
};

type Invitation = {
  id: string;
  email: string;
  created_at: string;
  expires_at: string;
  used_at: string | null;
  revoked_at: string | null;
};

export default function ApprovalsClient() {
  const [data, setData] = useState<ApprovalData>({
    applications: [],
  });
  const [displayNames, setDisplayNames] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [invitationEmail, setInvitationEmail] = useState("");
  const [invitationsLoading, setInvitationsLoading] = useState(true);
  const [invitationProcessing, setInvitationProcessing] = useState(false);
  const [currentTime, setCurrentTime] = useState<number | null>(null);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/sales-championship/approvals", {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load applications.");
      }

      setData({ applications: result.applications });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load applications."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const loadInvitations = useCallback(async () => {
    setInvitationsLoading(true);

    try {
      const response = await fetch("/api/sales-championship/invitations", {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load invitations.");
      }

      setInvitations(result.invitations as Invitation[]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load invitations."
      );
    } finally {
      setInvitationsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadApplications();
      void loadInvitations();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadApplications, loadInvitations]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setCurrentTime(Date.now());
    }, 0);

    const intervalId = window.setInterval(() => {
      setCurrentTime(Date.now());
    }, 60_000);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, []);

  async function sendInvitation(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (invitationProcessing) return;

    const email = invitationEmail.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      setError("Enter a valid email address.");
      return;
    }

    setInvitationProcessing(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/sales-championship/invitations", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to send invitation.");
      }

      setInvitationEmail("");
      setMessage(result.message || "Invitation sent successfully.");
      await loadInvitations();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to send invitation."
      );
    } finally {
      setInvitationProcessing(false);
    }
  }

  async function revokeInvitation(invitation: Invitation) {
    if (invitationProcessing) return;

    if (!window.confirm(`Revoke the invitation sent to ${invitation.email}?`)) {
      return;
    }

    setInvitationProcessing(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/sales-championship/invitations", {
        method: "DELETE",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: invitation.id }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to revoke invitation.");
      }

      setMessage(result.message || "Invitation revoked.");
      await loadInvitations();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to revoke invitation."
      );
    } finally {
      setInvitationProcessing(false);
    }
  }

  async function processApplication(
    application: Application,
    action: "approve" | "reject"
  ) {
    if (action === "approve" && !application.email_verified_at) {
      setError("This applicant must verify their email before approval.");
      return;
    }

    const displayName = displayNames[application.id]?.trim() || "";

    if (action === "approve" && !displayName) {
      setError("Enter the associate's display name before approval.");
      return;
    }

    if (action === "approve" && displayName.length > 80) {
      setError("The associate name must not exceed 80 characters.");
      return;
    }

    const confirmation =
      action === "approve"
        ? `Approve ${displayName} (${application.email})? A unique associate ID will be generated automatically.`
        : `Reject the application from ${application.email}?`;

    if (!window.confirm(confirmation)) {
      return;
    }

    setProcessing(application.id);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/sales-championship/approvals", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          userId: application.id,
          ...(action === "approve" ? { displayName } : {}),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "The action could not be completed.");
      }

      setMessage(result.message);
      await loadApplications();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "The action could not be completed."
      );
    } finally {
      setProcessing(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#10172A] px-5 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#19C6A0]">
              KEITIEM DIGITAL LABS
            </p>
            <h1 className="text-3xl font-bold tracking-tight">
              Associate applications
            </h1>
            <p className="mt-2 text-sm text-white/60">
              Review verified applicants and approve associates. Unique IDs are generated automatically.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/sales-championship"
            className="rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold transition hover:bg-white/10"
          >
            Back to dashboard
          </Link>
            <LogoutButton />
          </div>
        </header>

        <section className="mb-7 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-white/55">Pending applications</p>
            <p className="mt-2 text-3xl font-bold tabular-nums">
              {data.applications.length}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-white/55">Associate capacity</p><p className="mt-2 text-3xl font-bold">Unlimited</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-white/55">Verified applicants</p>
            <p className="mt-2 text-3xl font-bold tabular-nums">
              {data.applications.filter((item) => item.email_verified_at).length}
            </p>
          </div>
        </section>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-white/60">
            <ShieldCheck size={17} className="text-[#19C6A0]" />
            Manager-authorised application management
          </div>

          <button
            type="button"
            onClick={() => void loadApplications()}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold hover:bg-white/10 disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {error && (
          <div role="alert" className="mb-5 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200">
            {error}
          </div>
        )}

        {message && (
          <div role="status" className="mb-5 rounded-xl border border-[#19C6A0]/30 bg-[#19C6A0]/10 p-4 text-sm text-[#9CF0D7]">
            {message}
          </div>
        )}

        <section className="mb-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-[#19C6A0]" />
                <h2 className="text-lg font-semibold">Participant invitations</h2>
              </div>
              <p className="mt-1 text-sm text-white/55">
                Invite specific email addresses. Each invitation expires after 24 hours and can only be used once.
              </p>
            </div>

            <button
              type="button"
              onClick={() => void loadInvitations()}
              disabled={invitationsLoading || invitationProcessing}
              className="flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs font-semibold hover:bg-white/10 disabled:opacity-50"
            >
              <RefreshCw size={14} className={invitationsLoading ? "animate-spin" : ""} />
              Refresh invitations
            </button>
          </div>

          <form onSubmit={sendInvitation} className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="invitation-email" className="sr-only">
              Invitee email address
            </label>
            <input
              id="invitation-email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              value={invitationEmail}
              onChange={(event) => setInvitationEmail(event.target.value)}
              disabled={invitationProcessing}
              placeholder="participant@example.com"
              className="min-w-0 flex-1 rounded-xl border border-white/15 bg-[#17233B] px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#19C6A0] disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={invitationProcessing || !invitationEmail.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#245BDB] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={15} />
              {invitationProcessing ? "Processing..." : "Send invitation"}
            </button>
          </form>

          <div className="mt-6 border-t border-white/10 pt-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-white/85">
                Issued invitations
              </h3>
              <span className="text-xs text-white/45">
                {invitations.length} shown · latest 100
              </span>
            </div>

            {invitationsLoading ? (
              <p className="py-5 text-center text-sm text-white/50">
                Loading invitations...
              </p>
            ) : invitations.length === 0 ? (
              <p className="rounded-xl border border-white/10 bg-[#17233B]/50 p-5 text-center text-sm text-white/50">
                No invitations have been issued yet.
              </p>
            ) : (
              <div className="space-y-3">
                {invitations.map((invitation) => {
                  const expired =
                    !invitation.used_at &&
                    !invitation.revoked_at &&
                    currentTime !== null && new Date(invitation.expires_at).getTime() <= currentTime;

                  const status = invitation.used_at
                    ? "Used"
                    : invitation.revoked_at
                      ? "Revoked"
                      : expired
                        ? "Expired"
                        : "Pending";

                  const statusClass = invitation.used_at
                    ? "bg-[#19C6A0]/10 text-[#78E5C4]"
                    : status === "Pending"
                      ? "bg-amber-400/10 text-amber-200"
                      : "bg-white/10 text-white/50";

                  return (
                    <article
                      key={invitation.id}
                      className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#17233B]/50 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <p className="break-all text-sm font-semibold text-white">
                          {invitation.email}
                        </p>
                        <p className="mt-1 text-xs text-white/45">
                          Sent {new Date(invitation.created_at).toLocaleString("en-KE")}
                        </p>
                        <p className="mt-1 text-xs text-white/45">
                          Expires {new Date(invitation.expires_at).toLocaleString("en-KE")}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusClass}`}>
                          {status}
                        </span>

                        {status === "Pending" && (
                          <button
                            type="button"
                            onClick={() => void revokeInvitation(invitation)}
                            disabled={invitationProcessing}
                            className="flex items-center gap-1.5 rounded-lg border border-red-400/25 px-3 py-2 text-xs font-semibold text-red-200 hover:bg-red-400/10 disabled:opacity-50"
                          >
                            <Ban size={13} />
                            Revoke
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {loading ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-10 text-center text-sm text-white/60">
            Loading applications...
          </div>
        ) : data.applications.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-10 text-center">
            <CheckCircle2 className="mx-auto mb-4 text-[#19C6A0]" size={32} />
            <h2 className="text-lg font-semibold">No pending applications</h2>
            <p className="mt-2 text-sm text-white/55">
              New registrations awaiting review will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {data.applications.map((application) => {
              const verified = Boolean(application.email_verified_at);

              return (
                <article
                  key={application.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="break-all text-base font-semibold">
                        {application.email}
                      </h2>
                      <p className="mt-2 text-xs text-white/45">
                        Registered{" "}
                        {new Date(application.created_at).toLocaleString("en-KE")}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        verified
                          ? "bg-[#19C6A0]/10 text-[#78E5C4]"
                          : "bg-amber-400/10 text-amber-200"
                      }`}
                    >
                      {verified ? <CheckCircle2 size={14} /> : <Clock3 size={14} />}
                      {verified ? "Email verified" : "Email not verified"}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="w-full sm:max-w-sm">
                      <label
                        htmlFor={`display-name-${application.id}`}
                        className="mb-2 block text-xs font-semibold text-white/60"
                      >
                        Associate display name
                      </label>

                      <input
                        id={`display-name-${application.id}`}
                        type="text"
                        value={displayNames[application.id] || ""}
                        onChange={(event) =>
                          setDisplayNames((current) => ({
                            ...current,
                            [application.id]: event.target.value,
                          }))
                        }
                        maxLength={80}
                        autoComplete="name"
                        placeholder="Enter associate's name"
                        disabled={processing !== null}
                        className="mb-4 w-full rounded-xl border border-white/15 bg-[#17233B] px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#19C6A0] disabled:opacity-50"
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void processApplication(application, "reject")}
                        disabled={processing !== null}
                        className="flex items-center gap-2 rounded-xl border border-red-400/25 px-4 py-3 text-sm font-semibold text-red-200 hover:bg-red-400/10 disabled:opacity-50"
                      >
                        <XCircle size={16} />
                        Reject
                      </button>

                      <button
                        type="button"
                        onClick={() => void processApplication(application, "approve")}
                        disabled={
                          !verified || processing !== null
                        }
                        className="flex items-center gap-2 rounded-xl bg-[#245BDB] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <CheckCircle2 size={16} />
                        {processing === application.id ? "Processing..." : "Approve"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <footer className="mt-10 border-t border-white/10 pt-5 text-xs text-white/35">
          © {new Date().getFullYear()} KEITIEM DIGITAL LABS · Sales Championship
        </footer>
      </div>
    </main>
  );
}
