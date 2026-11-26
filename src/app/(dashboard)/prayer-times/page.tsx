import { ensureUserBootstrapped } from "@/db/bootstrap";
import { getSession } from "@/lib/auth/session";
import { PrayerTimesClient } from "@/components/prayer/prayer-times-client";

export default async function PrayerTimesPage() {
  const session = await getSession();
  if (!session) return null;

  const { prayerSettings } = await ensureUserBootstrapped(
    session.userId,
    session.email.split("@")[0] || "Reader"
  );

  return (
    <PrayerTimesClient
      userId={session.userId}
      initialSettings={prayerSettings}
    />
  );
}
