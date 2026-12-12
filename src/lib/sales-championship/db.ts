import "server-only";

import { neon } from "@neondatabase/serverless";

let databaseClient: ReturnType<typeof neon> | undefined;

export function getSalesDatabase() {
  if (!databaseClient) {
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
      throw new Error(
        "The DATABASE_URL environment variable is not configured."
      );
    }

    databaseClient = neon(connectionString);
  }

  return databaseClient;
}
