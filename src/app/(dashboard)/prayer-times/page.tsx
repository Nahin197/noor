import { getUserProfileAndSettings } from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { PrayerTimesClient } from "@/components/prayer/prayer-times-client";

export default async function PrayerTimesPage() {
  const session = await getSession();
  if (!session) return null;

  const { prayerSettings } = await getUserProfileAndSettings(session.userId);

  return (
    <PrayerTimesClient
      userId={session.userId}
      initialSettings={prayerSettings}
    />
  );
}
