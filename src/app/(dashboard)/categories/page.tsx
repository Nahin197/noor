import { getCategoryDuaCounts, getUserCategories } from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { CategoriesClient } from "@/components/categories/categories-client";

export default async function CategoriesPage() {
  const session = await getSession();
  if (!session) return null;

  const [categories, duaCounts] = await Promise.all([
    getUserCategories(session.userId),
    getCategoryDuaCounts(session.userId),
  ]);

  return (
    <CategoriesClient
      initialCategories={categories}
      duaCounts={duaCounts}
    />
  );
}
