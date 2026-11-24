import { createClient } from "@/lib/supabase/server";
import type { Category } from "@/types/database";
import { CategoriesClient } from "@/components/categories/categories-client";

export default async function CategoriesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const [{ data: categories }, { data: duas }] = await Promise.all([
    supabase
      .from("categories")
      .select("*")
      .eq("user_id", user.id)
      .order("is_default", { ascending: false })
      .order("name", { ascending: true }),
    supabase.from("duas").select("category_id").eq("user_id", user.id),
  ]);

  const duaCounts: Record<string, number> = {};
  for (const row of duas ?? []) {
    if (row.category_id) {
      duaCounts[row.category_id] = (duaCounts[row.category_id] ?? 0) + 1;
    }
  }

  return (
    <CategoriesClient
      userId={user.id}
      initialCategories={(categories as Category[]) ?? []}
      duaCounts={duaCounts}
    />
  );
}
