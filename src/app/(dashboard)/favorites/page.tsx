import { createClient } from "@/lib/supabase/server";
import type { Dua } from "@/types/database";
import { FavoritesClient } from "@/components/duas/favorites-client";

export default async function FavoritesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: favorites } = await supabase
    .from("duas")
    .select("*, category:categories(*)")
    .eq("user_id", user.id)
    .eq("is_favorite", true)
    .order("updated_at", { ascending: false });

  return (
    <FavoritesClient
      userId={user.id}
      initialFavorites={(favorites as Dua[]) ?? []}
    />
  );
}
