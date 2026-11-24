import { createClient } from "@/lib/supabase/server";
import type { PrayerSettings } from "@/types/database";
import { PrayerTimesClient } from "@/components/prayer/prayer-times-client";

export default async function PrayerTimesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: prayerSettings } = await supabase
    .from("prayer_settings")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  return (
    <PrayerTimesClient
      userId={user.id}
      initialSettings={(prayerSettings as PrayerSettings) ?? null}
    />
  );
}
