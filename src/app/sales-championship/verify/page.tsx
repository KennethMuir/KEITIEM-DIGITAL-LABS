"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

type VerificationState = "ready" | "verifying" | "success" | "error";

function VerificationContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const validToken = /^[a-f0-9]{64}$/i.test(token);

  const [state, setState] = useState<VerificationState>(
    validToken ? "ready" : "error"
  );
  const [responseMessage, setResponseMessage] = useState("");

  const message =
    responseMessage ||
    (state === "ready"
      ? "Confirm your email address to complete verification."
      : state === "verifying"
        ? "Verifying your email address..."
        : state === "success"
          ? "Your email address has been verified successfully."
          : "This verification link is invalid or incomplete.");

  async function verifyEmail() {
    if (!validToken || state !== "ready") return;

    setState("verifying");
    setResponseMessage("Verifying your email address...");

    try {
      const response = await fetch("/api/sales-championship/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Email verification could not be completed."
        );
      }

      setState("success");
      setResponseMessage(
        result.message || "Your email address has been verified successfully."
      );
    } catch (error) {
      setState("error");
      setResponseMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#10172A] px-5 py-12 text-white">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#19C6A0]">
          KEITIEM DIGITAL LABS
        </p>

        <h1 className="mb-4 text-3xl font-bold tracking-tight">
          Email verification
        </h1>

        <p className="mb-8 text-sm leading-7 text-white/65">
          Verify your email address to complete your Sales Championship
          registration.
        </p>

        <div
          className={`mb-7 rounded-xl border p-4 text-sm leading-6 ${
            state === "success"
              ? "border-[#19C6A0]/30 bg-[#19C6A0]/10 text-[#19C6A0]"
              : state === "error"
                ? "border-red-400/30 bg-red-400/10 text-red-200"
                : "border-white/10 bg-white/[0.03] text-white/75"
          }`}
          role="status"
          aria-live="polite"
        >
          {message}
        </div>

        {state === "ready" && (
          <button
            type="button"
            onClick={verifyEmail}
            className="w-full rounded-xl bg-[#245BDB] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#3470F5]"
          >
            Verify email address
          </button>
        )}

        {state === "verifying" && (
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-xl bg-[#245BDB]/60 px-5 py-3.5 text-sm font-semibold text-white"
          >
            Verifying...
          </button>
        )}

        {state === "success" && (
          <a
            href="/sales-championship/login"
            className="block w-full rounded-xl bg-[#245BDB] px-5 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#3470F5]"
          >
            Continue to login
          </a>
        )}

        {state === "error" && (
          <a
            href="/sales-championship/login"
            className="block text-center text-sm font-medium text-[#19C6A0] hover:underline"
          >
            Return to login
          </a>
        )}
      </section>
    </main>
  );
}

export default function SalesChampionshipVerifyPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#10172A] px-5 py-12 text-white">
          <p className="text-sm text-white/65">
            Preparing your verification request...
          </p>
        </main>
      }
    >
      <VerificationContent />
    </Suspense>
  );
}