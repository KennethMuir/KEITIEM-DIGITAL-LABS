"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function SalesChampionshipLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError(false);
    setMessage("Signing you in...");

    try {
      const response = await fetch("/api/sales-championship/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Unable to sign in. Please try again."
        );
      }

      setPassword("");
      setMessage("Login successful. Redirecting...");

      router.push("/sales-championship");
    } catch (err) {
      setError(true);
      setMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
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
          Sales Championship
        </h1>

        <p className="mb-8 text-sm leading-7 text-white/65">
          Sign in to access your authorised championship workspace.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="sales-email"
              className="mb-2 block text-sm font-medium text-white/85"
            >
              Email address
            </label>

            <input
              id="sales-email"
              type="email"
              autoComplete="username"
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
              htmlFor="sales-password"
              className="mb-2 block text-sm font-medium text-white/85"
            >
              Password
            </label>

            <input
              id="sales-password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={72}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={loading}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-white/10 bg-[#10172A] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#245BDB] focus:ring-2 focus:ring-[#245BDB]/20 disabled:opacity-60"
            />
          </div>

          {message && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-xl border p-4 text-sm leading-6 ${
                error
                  ? "border-red-400/30 bg-red-400/10 text-red-200"
                  : "border-[#19C6A0]/30 bg-[#19C6A0]/10 text-[#19C6A0]"
              }`}
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !email.trim() || !password}
            className="w-full rounded-xl bg-[#245BDB] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#3470F5] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-7 border-t border-white/10 pt-6 text-center">
          <p className="text-sm leading-6 text-white/55">
            Registration is by invitation only. Contact the programme manager
            if you have been authorised to participate but have not received
            your invitation email.
          </p>
        </div>

        <p className="mt-8 text-center text-xs leading-6 text-white/35">
          Access is restricted to authorised Sales Championship participants.
          New registrations require email verification and manager approval.
        </p>
      </section>
    </main>
  );
}
