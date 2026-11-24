import type { User } from "@supabase/supabase-js";
import {
  DEFAULT_CATEGORIES,
  DEFAULT_PRAYER_SETTINGS,
  DEFAULT_TASBIH_PRESETS,
  DEFAULT_USER_SETTINGS,
} from "@/constants/defaults";
import { createClient } from "@/lib/supabase/server";
import type {
  PrayerSettings,
  Profile,
  UserSettings,
} from "@/types/database";

/**
 * Ensures an authenticated user has their profile, default categories,
 * user settings, prayer settings, and default tasbih presets initialized.
 */
export async function ensureUserBootstrapped(user: User): Promise<{
  profile: Profile | null;
  settings: UserSettings | null;
  prayerSettings: PrayerSettings | null;
}> {
  const supabase = await createClient();

  const fallbackName =
    (user.user_metadata?.display_name as string | undefined)?.trim() ||
    user.email?.split("@")[0] ||
    "Reader";

  const { data: existingProfile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  let profile = existingProfile as Profile | null;
  if (!profile) {
    const { data: insertedProfile } = await supabase
      .from("profiles")
      .upsert({ id: user.id, display_name: fallbackName }, { onConflict: "id" })
      .select("*")
      .maybeSingle();
    profile = insertedProfile as Profile | null;
  }

  const { count: categoryCount } = await supabase
    .from("categories")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id);

  if ((categoryCount ?? 0) === 0) {
    await supabase.from("categories").upsert(
      DEFAULT_CATEGORIES.map((c) => ({
        user_id: user.id,
        name: c.name,
        description: c.description,
        icon: c.icon,
        is_default: true,
      })),
      { onConflict: "user_id,name" }
    );
  }

  const { data: existingSettings } = await supabase
    .from("user_settings")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  let settings = existingSettings as UserSettings | null;
  if (!settings) {
    const { data: insertedSettings } = await supabase
      .from("user_settings")
      .upsert(
        { user_id: user.id, ...DEFAULT_USER_SETTINGS },
        { onConflict: "user_id" }
      )
      .select("*")
      .maybeSingle();
    settings = insertedSettings as UserSettings | null;
  }

  const { data: existingPrayer } = await supabase
    .from("prayer_settings")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  let prayerSettings = existingPrayer as PrayerSettings | null;
  if (!prayerSettings) {
    const { data: insertedPrayer } = await supabase
      .from("prayer_settings")
      .upsert(
        { user_id: user.id, ...DEFAULT_PRAYER_SETTINGS },
        { onConflict: "user_id" }
      )
      .select("*")
      .maybeSingle();
    prayerSettings = insertedPrayer as PrayerSettings | null;
  }

  const { count: presetCount } = await supabase
    .from("tasbih_presets")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id);

  if ((presetCount ?? 0) === 0) {
    await supabase.from("tasbih_presets").insert(
      DEFAULT_TASBIH_PRESETS.map((p) => ({
        user_id: user.id,
        title: p.title,
        arabic_text: p.arabic_text,
        bangla_pronunciation: p.bangla_pronunciation,
        bangla_meaning: p.bangla_meaning,
        target_count: p.target_count,
        is_default: true,
      }))
    );
  }

  return { profile, settings, prayerSettings };
}
