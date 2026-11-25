import {
  getUserCategories,
  getUserDuasWithCategories,
  getUserProfileAndSettings,
  getUserReadingHistory,
  getUserTasbihData,
} from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { computeTasbihStats } from "@/lib/tasbih/stats";
import { DashboardClient } from "@/components/dashboard/dashboard-client";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) return null;

  const [
    { profile, settings, prayerSettings },
    duaList,
    categoryList,
    history,
    tasbihData,
  ] = await Promise.all([
    getUserProfileAndSettings(session.userId),
    getUserDuasWithCategories(session.userId),
    getUserCategories(session.userId),
    getUserReadingHistory(session.userId, 1),
    getUserTasbihData(session.userId),
  ]);

  const categoryCounts: Record<string, number> = {};
  for (const d of duaList) {
    if (d.category_id) {
      categoryCounts[d.category_id] = (categoryCounts[d.category_id] ?? 0) + 1;
    }
  }

  const tasbihStats = computeTasbihStats(tasbihData.sessions);
  const displayName =
    profile?.display_name?.trim() || session.email.split("@")[0] || "Friend";

  return (
    <DashboardClient
      displayName={displayName}
      userEmail={session.email}
      duas={duaList}
      categories={categoryList}
      categoryCounts={categoryCounts}
      lastRead={history[0] ?? null}
      todayTasbihCount={tasbihStats.todayCount}
      userSettings={settings}
      prayerSettings={prayerSettings}
    />
  );
}
