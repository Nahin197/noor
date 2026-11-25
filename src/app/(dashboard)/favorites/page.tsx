import { getUserDuasWithCategories } from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { FavoritesClient } from "@/components/duas/favorites-client";

export default async function FavoritesPage() {
  const session = await getSession();
  if (!session) return null;

  const favorites = await getUserDuasWithCategories(session.userId, {
    favoritesOnly: true,
  });

  return <FavoritesClient initialFavorites={favorites} />;
}
