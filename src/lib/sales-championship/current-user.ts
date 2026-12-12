import "server-only";

import { getSalesDatabase } from "@/lib/sales-championship/db";
import { getSalesSession, type SalesSession } from "@/lib/sales-championship/session";

type DatabaseUser = {
  id: string;
  email: string;
  role: "manager" | "associate";
  status: "pending" | "active" | "rejected" | "disabled";
  associate_id: string | null;
  email_verified_at: string | null;
  associate_active: boolean | null;
};

export async function getCurrentSalesUser(): Promise<SalesSession | null> {
  const session = await getSalesSession();

  if (!session) {
    return null;
  }

  const sql = getSalesDatabase();

  const result = await sql`
    SELECT
      users.id,
      users.email,
      users.role,
      users.status,
      users.associate_id,
      users.email_verified_at,
      associates.active AS associate_active
    FROM sales_championship_users AS users
    LEFT JOIN sales_championship_associates AS associates
      ON associates.user_id = users.id
      AND associates.associate_id = users.associate_id
    WHERE users.id = ${session.userId}::uuid
    LIMIT 1
  `;

  const users = result as unknown as DatabaseUser[];
  const user = users[0];

  if (
    !user ||
    user.status !== "active" ||
    !user.email_verified_at
  ) {
    return null;
  }

  if (
    user.role === "manager" &&
    user.associate_id !== null
  ) {
    return null;
  }

  if (
    user.role === "associate" &&
    (
      !user.associate_id ||
      user.associate_active !== true
    )
  ) {
    return null;
  }

  return {
    userId: user.id,
    email: user.email,
    role: user.role,
    associateId: user.associate_id,
  };
}
