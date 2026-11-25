import { getUserCategories, getUserDuasWithCategories } from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { CategoriesClient } from "@/components/categories/categories-client";

export default async function CategoriesPage() {
  const session = await getSession();
  if (!session) return null;

  const [categories, duas] = await Promise.all([
    getUserCategories(session.userId),
    getUserDuasWithCategories(session.userId),
  ]);

  const duaCounts: Record<string, number> = {};
  for (const row of duas) {
    if (row.category_id) {
      duaCounts[row.category_id] = (duaCounts[row.category_id] ?? 0) + 1;
    }
  }

  return (
    <CategoriesClient
      initialCategories={categories}
      duaCounts={duaCounts}
    />
  );
}
