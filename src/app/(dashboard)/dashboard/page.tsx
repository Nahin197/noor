import { createClient } from "@/lib/supabase/server";
import { computeTasbihStats } from "@/lib/tasbih/stats";
import type {
  Category,
  Dua,
  PrayerSettings,
  ReadingHistoryItem,
  TasbihSession,
  UserSettings,
} from "@/types/database";
import { DashboardClient } from "@/components/dashboard/dashboard-client";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const [
    { data: profile },
    { data: duas },
    { data: categories },
    { data: history },
    { data: tasbihSessions },
    { data: userSettings },
    { data: prayerSettings },
  ] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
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
      .select("*, dua:duas(*, category:categories(*))")
      .eq("user_id", user.id)
      .order("last_read_at", { ascending: false })
      .limit(1),
    supabase
      .from("tasbih_sessions")
      .select("current_count, is_completed, started_at, updated_at, completed_at")
      .eq("user_id", user.id),
    supabase
      .from("user_settings")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase
      .from("prayer_settings")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle(),
  ]);

  const duaList = (duas as Dua[]) ?? [];
  const categoryCounts: Record<string, number> = {};
  for (const d of duaList) {
    if (d.category_id) {
      categoryCounts[d.category_id] = (categoryCounts[d.category_id] ?? 0) + 1;
    }
  }

  const tasbihStats = computeTasbihStats(
    (tasbihSessions as TasbihSession[]) ?? []
  );

  const displayName =
    profile?.display_name?.trim() || user.email?.split("@")[0] || "Friend";

  return (
    <DashboardClient
      displayName={displayName}
      userEmail={user.email ?? ""}
      duas={duaList}
      categories={(categories as Category[]) ?? []}
      categoryCounts={categoryCounts}
      lastRead={(history?.[0] as ReadingHistoryItem | undefined) ?? null}
      todayTasbihCount={tasbihStats.todayCount}
      userSettings={(userSettings as UserSettings) ?? null}
      prayerSettings={(prayerSettings as PrayerSettings) ?? null}
    />
  );
}
