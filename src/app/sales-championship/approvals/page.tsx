import { redirect } from "next/navigation";
import { getCurrentSalesUser } from "@/lib/sales-championship/current-user";
import ApprovalsClient from "./approvals-client";


export const instant = false;

export default async function SalesApprovalsPage() {
  const user = await getCurrentSalesUser();

  if (!user) {
    redirect("/sales-championship/login");
  }

  if (user.role !== "manager" || user.associateId !== null) {
    redirect("/sales-championship/associate");
  }

  return <ApprovalsClient />;
}
