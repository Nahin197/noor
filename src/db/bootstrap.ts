import { cache } from "react";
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
 * Fast path executes 1 parallel batch (3 queries) for existing users and is
 * deduplicated per server request via React cache().
 */
export const ensureUserBootstrapped = cache(
  async (
    userId: string,
    fallbackDisplayName: string,
    forceFullCheck = false
  ): Promise<{
    profile: Profile | null;
    settings: UserSettings | null;
    prayerSettings: PrayerSettings | null;
  }> => {
    const db = getDb();

    const [[existingProfile], [existingSettings], [existingPrayer]] =
      await Promise.all([
        db.select().from(profiles).where(eq(profiles.id, userId)).limit(1),
        db
          .select()
          .from(userSettings)
          .where(eq(userSettings.user_id, userId))
          .limit(1),
        db
          .select()
          .from(prayerSettings)
          .where(eq(prayerSettings.user_id, userId))
          .limit(1),
      ]);

    // Fast path: returning users already have profile, user_settings, and prayer_settings
    if (!forceFullCheck && existingProfile && existingSettings && existingPrayer) {
      return {
        profile: existingProfile as Profile,
        settings: existingSettings as UserSettings,
        prayerSettings: existingPrayer as PrayerSettings,
      };
    }

    const [profileResult, settingsResult, prayerResult, catCountRes, presetCountRes] =
      await Promise.all([
        existingProfile
          ? Promise.resolve(existingProfile)
          : db
              .insert(profiles)
              .values({ id: userId, display_name: fallbackDisplayName })
              .onConflictDoNothing()
              .returning()
              .then((rows) => rows[0] ?? null),
        existingSettings
          ? Promise.resolve(existingSettings)
          : db
              .insert(userSettings)
              .values({ user_id: userId, ...DEFAULT_USER_SETTINGS })
              .onConflictDoNothing()
              .returning()
              .then((rows) => rows[0] ?? null),
        existingPrayer
          ? Promise.resolve(existingPrayer)
          : db
              .insert(prayerSettings)
              .values({ user_id: userId, ...DEFAULT_PRAYER_SETTINGS })
              .onConflictDoNothing()
              .returning()
              .then((rows) => rows[0] ?? null),
        db
          .select({ count: sql<number>`count(*)::int` })
          .from(categories)
          .where(eq(categories.user_id, userId))
          .then((rows) => rows[0]?.count ?? 0),
        db
          .select({ count: sql<number>`count(*)::int` })
          .from(tasbihPresets)
          .where(eq(tasbihPresets.user_id, userId))
          .then((rows) => rows[0]?.count ?? 0),
      ]);

    const seedTasks: Promise<unknown>[] = [];
    if (catCountRes === 0) {
      seedTasks.push(
        db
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
          .onConflictDoNothing()
      );
    }

    if (presetCountRes === 0) {
      seedTasks.push(
        db.insert(tasbihPresets).values(
          DEFAULT_TASBIH_PRESETS.map((p) => ({
            user_id: userId,
            title: p.title,
            arabic_text: p.arabic_text,
            bangla_pronunciation: p.bangla_pronunciation,
            bangla_meaning: p.bangla_meaning,
            target_count: p.target_count,
            is_default: true,
          }))
        )
      );
    }

    if (seedTasks.length > 0) {
      await Promise.all(seedTasks);
    }

    return {
      profile: (profileResult as Profile) ?? null,
      settings: (settingsResult as UserSettings) ?? null,
      prayerSettings: (prayerResult as PrayerSettings) ?? null,
    };
  }
);
