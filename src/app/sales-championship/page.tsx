import { redirect } from "next/navigation";
import { getCurrentSalesUser } from "@/lib/sales-championship/current-user";
import DashboardClient from "./dashboard-client";


export const instant = false;

export default async function SalesChampionshipPage() {
  const user = await getCurrentSalesUser();

  if (!user) {
    redirect("/sales-championship/login");
  }

  if (user.role === "associate") {
    redirect("/sales-championship/associate");
  }

  return <DashboardClient />;
}
