"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";

function subscribeToSearchParams(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);

  return () => {
    window.removeEventListener("popstate", onStoreChange);
  };
}

function getSearchParamsSnapshot() {
  return window.location.search;
}

function getServerSearchParamsSnapshot() {
  return null;
}


export default function SalesChampionshipRegisterPage() {
  const search = useSyncExternalStore(
    subscribeToSearchParams,
    getSearchParamsSnapshot,
    getServerSearchParamsSnapshot
  );

  const inviteChecked = search !== null;
  const rawInviteToken =
    search === null ? "" : new URLSearchParams(search).get("invite") || "";
  const inviteToken = /^[a-f0-9]{64}$/i.test(rawInviteToken)
    ? rawInviteToken
    : "";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);



  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading || !inviteToken) return;

    if (password.length < 12) {
      setMessage("Your password must contain at least 12 characters.");
      setSuccess(false);
      return;
    }

    if (new TextEncoder().encode(password).length > 72) {
      setMessage("Your password exceeds the maximum supported length.");
      setSuccess(false);
      return;
    }

    if (password !== confirmation) {
      setMessage("Your passwords do not match.");
      setSuccess(false);
      return;
    }

    if (!accepted) {
      setMessage("Please accept the programme access conditions.");
      setSuccess(false);
      return;
    }

    setLoading(true);
    setMessage("Submitting your registration...");
    setSuccess(false);

    try {
      const response = await fetch("/api/sales-championship/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
          inviteToken,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Registration could not be completed."
        );
      }

      setSuccess(true);
      setMessage(
        result.message ||
          "Registration received. Check your inbox and spam folder for verification instructions."
      );

      setEmail("");
      setPassword("");
      setConfirmation("");
      setAccepted(false);
    } catch (err) {
      setSuccess(false);
      setMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#10172A] px-5 py-12 text-white">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#19C6A0]">
          KEITIEM DIGITAL LABS
        </p>

        <h1 className="mb-3 text-3xl font-bold tracking-tight">
          Join the Championship
        </h1>

        {!inviteChecked ? (
          <p className="text-sm leading-7 text-white/65">
            Checking your invitation...
          </p>
        ) : !inviteToken ? (
          <>
            <p className="mb-6 text-sm leading-7 text-white/65">
              Registration is by invitation only. You need a valid invitation
              link issued by the programme manager to create a participant
              account.
            </p>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-white/55">
              If you have already received an invitation, open the complete
              registration link from your invitation email.
            </div>
          </>
        ) : (
          <>
            <p className="mb-8 text-sm leading-7 text-white/65">
              Your invitation has been received. Complete the form using the
              email address to which the invitation was issued.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="register-email"
                  className="mb-2 block text-sm font-medium text-white/85"
                >
                  Invited email address
                </label>

                <input
                  id="register-email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  disabled={loading}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#10172A] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#245BDB] focus:ring-2 focus:ring-[#245BDB]/20 disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="register-password"
                  className="mb-2 block text-sm font-medium text-white/85"
                >
                  Create password
                </label>

                <input
                  id="register-password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={12}
                  maxLength={72}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={loading}
                  placeholder="At least 12 characters"
                  className="w-full rounded-xl border border-white/10 bg-[#10172A] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#245BDB] focus:ring-2 focus:ring-[#245BDB]/20 disabled:opacity-60"
                />

                <p className="mt-2 text-xs text-white/40">
                  Use at least 12 characters. Avoid reusing passwords from
                  other accounts.
                </p>
              </div>

              <div>
                <label
                  htmlFor="register-confirmation"
                  className="mb-2 block text-sm font-medium text-white/85"
                >
                  Confirm password
                </label>

                <input
                  id="register-confirmation"
                  type="password"
                  autoComplete="new-password"
                  required
                  maxLength={72}
                  value={confirmation}
                  onChange={(event) => setConfirmation(event.target.value)}
                  disabled={loading}
                  placeholder="Enter your password again"
                  className="w-full rounded-xl border border-white/10 bg-[#10172A] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#245BDB] focus:ring-2 focus:ring-[#245BDB]/20 disabled:opacity-60"
                />
              </div>

              <label className="flex items-start gap-3 text-sm leading-6 text-white/65">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(event) => setAccepted(event.target.checked)}
                  disabled={loading}
                  className="mt-1 size-4 shrink-0 accent-[#19C6A0]"
                />

                <span>
                  I understand that registration does not guarantee immediate
                  access. I must verify my email address and receive manager
                  approval before I can access the Sales Championship workspace.
                </span>
              </label>

              {message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border p-4 text-sm leading-6 ${
                    success
                      ? "border-[#19C6A0]/30 bg-[#19C6A0]/10 text-[#19C6A0]"
                      : "border-red-400/30 bg-red-400/10 text-red-200"
                  }`}
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={
                  loading ||
                  !email.trim() ||
                  !password ||
                  !confirmation ||
                  !accepted
                }
                className="w-full rounded-xl bg-[#245BDB] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#3470F5] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Create participant account"}
              </button>
            </form>
          </>
        )}

        <div className="mt-7 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-white/55">Already registered?</p>

          <a
            href="/sales-championship/login"
            className="mt-2 inline-block text-sm font-semibold text-[#19C6A0] hover:underline"
          >
            Return to sign in
          </a>
        </div>
      </section>
    </main>
  );
}
