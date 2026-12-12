import { redirect } from "next/navigation";
import { getCurrentSalesUser } from "@/lib/sales-championship/current-user";
import LogoutButton from "@/app/sales-championship/logout-button";


export const instant = false;

export default async function SalesAssociatePage() {
  const user = await getCurrentSalesUser();

  if (!user) {
    redirect("/sales-championship/login");
  }

  if (user.role === "manager") {
    redirect("/sales-championship");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#10172A] px-5 py-12 text-white">
      <section className="w-full max-w-xl rounded-2xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#19C6A0]">
          KEITIEM DIGITAL LABS
        </p>

        <h1 className="mb-4 text-3xl font-bold tracking-tight">
          Associate workspace
        </h1>

        <p className="text-sm leading-7 text-white/65">
          Your account is authenticated and assigned to the Sales Championship.
          Your personal workspace is being prepared.
        </p>

        <p className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/55">
          Associate access is restricted to your assigned participant account.
        </p>

        <LogoutButton className="mt-7 [&_button]:border-transparent [&_button]:bg-[#245BDB] [&_button]:px-5 [&_button]:py-3 [&_button]:hover:bg-[#3470F5]" />
      </section>
    </main>
  );
}
