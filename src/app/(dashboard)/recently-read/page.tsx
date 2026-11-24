import { createClient } from "@/lib/supabase/server";
import type { ReadingHistoryItem } from "@/types/database";
import { RecentlyReadClient } from "@/components/duas/recently-read-client";

export default async function RecentlyReadPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: history } = await supabase
    .from("reading_history")
    .select("*, dua:duas(*, category:categories(*))")
    .eq("user_id", user.id)
    .order("last_read_at", { ascending: false });

  return (
    <RecentlyReadClient
      userId={user.id}
      initialHistory={(history as ReadingHistoryItem[]) ?? []}
    />
  );
}
