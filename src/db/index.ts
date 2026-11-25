import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "@/db/schema";

export function getDatabaseEnv() {
  const url = process.env.DATABASE_URL ?? "";
  const isConfigured =
    (url.startsWith("postgres://") || url.startsWith("postgresql://")) &&
    !url.includes("your_password") &&
    !url.includes("ep-your-endpoint");

  return { url, isConfigured };
}

let cachedDb: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function getDb() {
  const { url, isConfigured } = getDatabaseEnv();
  if (!isConfigured) {
    throw new Error(
      "DATABASE_URL is not configured. Set your Neon PostgreSQL connection string in .env.local."
    );
  }
  if (!cachedDb) {
    const sql = neon(url);
    cachedDb = drizzle(sql, { schema });
  }
  return cachedDb;
}
