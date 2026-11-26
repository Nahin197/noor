import { ensureUserBootstrapped } from "@/db/bootstrap";
import {
  getTodayTasbihCount,
  getUserCategories,
  getUserDuasWithCategories,
  getUserReadingHistory,
} from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { DashboardClient } from "@/components/dashboard/dashboard-client";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) return null;

  const fallbackName = session.email.split("@")[0] || "Reader";

  const [
    { profile, settings, prayerSettings },
    duaList,
    categoryList,
    history,
    todayTasbihCount,
  ] = await Promise.all([
    ensureUserBootstrapped(session.userId, fallbackName),
    getUserDuasWithCategories(session.userId),
    getUserCategories(session.userId),
    getUserReadingHistory(session.userId, 1),
    getTodayTasbihCount(session.userId),
  ]);

  const categoryCounts: Record<string, number> = {};
  for (const d of duaList) {
    if (d.category_id) {
      categoryCounts[d.category_id] = (categoryCounts[d.category_id] ?? 0) + 1;
    }
  }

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
      todayTasbihCount={todayTasbihCount}
      userSettings={settings}
      prayerSettings={prayerSettings}
    />
  );
}
