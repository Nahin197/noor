import { createClient } from "@/lib/supabase/server";
import type { Category, Dua } from "@/types/database";
import { MyDuasClient } from "@/components/duas/my-duas-client";

export default async function MyDuasPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const [{ data: duas }, { data: categories }, { data: history }] =
    await Promise.all([
      supabase
        .from("duas")
        .select("*, category:categories(*)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("categories")
        .select("*")
        .eq("user_id", user.id)
        .order("is_default", { ascending: false })
        .order("name", { ascending: true }),
      supabase
        .from("reading_history")
        .select("dua_id, last_read_at")
        .eq("user_id", user.id),
    ]);

  const readTimestamps: Record<string, string> = {};
  for (const row of history ?? []) {
    readTimestamps[row.dua_id] = row.last_read_at;
  }

  return (
    <MyDuasClient
      userId={user.id}
      initialDuas={(duas as Dua[]) ?? []}
      categories={(categories as Category[]) ?? []}
      readTimestamps={readTimestamps}
      initialCategoryFilter={params.category ?? "all"}
      initialQuery={params.q ?? ""}
    />
  );
}
