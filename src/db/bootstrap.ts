import { eq, sql } from "drizzle-orm";
import { getDb } from "@/db";
import {
  categories,
  prayerSettings,
  profiles,
  tasbihPresets,
  userSettings,
} from "@/db/schema";
import {
  DEFAULT_CATEGORIES,
  DEFAULT_PRAYER_SETTINGS,
  DEFAULT_TASBIH_PRESETS,
  DEFAULT_USER_SETTINGS,
} from "@/constants/defaults";
import type {
  PrayerSettings,
  Profile,
  UserSettings,
} from "@/types/database";

/**
 * Ensures an authenticated user has their profile, default categories,
 * user settings, prayer settings, and default Tasbih presets initialized.
 */
export async function ensureUserBootstrapped(
  userId: string,
  fallbackDisplayName: string
): Promise<{
  profile: Profile | null;
  settings: UserSettings | null;
  prayerSettings: PrayerSettings | null;
}> {
  const db = getDb();

  let [profile] = await db
    .select()
    .from(profiles)
    .where(eq(profiles.id, userId))
    .limit(1);

  if (!profile) {
    const [inserted] = await db
      .insert(profiles)
      .values({ id: userId, display_name: fallbackDisplayName })
      .onConflictDoNothing()
      .returning();
    profile = inserted;
  }

  const [{ count: categoryCount }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(categories)
    .where(eq(categories.user_id, userId));

  if ((categoryCount ?? 0) === 0) {
    await db
      .insert(categories)
      .values(
        DEFAULT_CATEGORIES.map((c) => ({
          user_id: userId,
          name: c.name,
          description: c.description,
          icon: c.icon,
          is_default: true,
        }))
      )
      .onConflictDoNothing();
  }

  let [settings] = await db
    .select()
    .from(userSettings)
    .where(eq(userSettings.user_id, userId))
    .limit(1);

  if (!settings) {
    const [inserted] = await db
      .insert(userSettings)
      .values({ user_id: userId, ...DEFAULT_USER_SETTINGS })
      .onConflictDoNothing()
      .returning();
    settings = inserted;
  }

  let [prayer] = await db
    .select()
    .from(prayerSettings)
    .where(eq(prayerSettings.user_id, userId))
    .limit(1);

  if (!prayer) {
    const [inserted] = await db
      .insert(prayerSettings)
      .values({ user_id: userId, ...DEFAULT_PRAYER_SETTINGS })
      .onConflictDoNothing()
      .returning();
    prayer = inserted;
  }

  const [{ count: presetCount }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(tasbihPresets)
    .where(eq(tasbihPresets.user_id, userId));

  if ((presetCount ?? 0) === 0) {
    await db.insert(tasbihPresets).values(
      DEFAULT_TASBIH_PRESETS.map((p) => ({
        user_id: userId,
        title: p.title,
        arabic_text: p.arabic_text,
        bangla_pronunciation: p.bangla_pronunciation,
        bangla_meaning: p.bangla_meaning,
        target_count: p.target_count,
        is_default: true,
      }))
    );
  }

  return {
    profile: (profile as Profile) ?? null,
    settings: (settings as UserSettings) ?? null,
    prayerSettings: (prayer as PrayerSettings) ?? null,
  };
}
