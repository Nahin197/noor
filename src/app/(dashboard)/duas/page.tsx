import {
  getUserCategories,
  getUserDuasWithCategories,
  getUserReadingHistory,
} from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { MyDuasClient } from "@/components/duas/my-duas-client";

export default async function MyDuasPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const session = await getSession();
  if (!session) return null;

  const [duas, categories, history] = await Promise.all([
    getUserDuasWithCategories(session.userId),
    getUserCategories(session.userId),
    getUserReadingHistory(session.userId),
  ]);

  const readTimestamps: Record<string, string> = {};
  for (const row of history) {
    readTimestamps[row.dua_id] = row.last_read_at;
  }

  return (
    <MyDuasClient
      initialDuas={duas}
      categories={categories}
      readTimestamps={readTimestamps}
      initialCategoryFilter={params.category ?? "all"}
      initialQuery={params.q ?? ""}
    />
  );
}
