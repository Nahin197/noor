import { cache } from "react";
import { and, asc, desc, eq, gte, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { ensureUserBootstrapped } from "@/db/bootstrap";
import {
  adhkarProgress,
  categories,
  duas,
  prayerSettings,
  profiles,
  pushSubscriptions,
  readingHistory,
  tasbihPresets,
  tasbihSessions,
  userSettings,
} from "@/db/schema";
import type {
  AdhkarProgressRecord,
  Category,
  Dua,
  PrayerSettings,
  Profile,
  ReadingHistoryItem,
  TasbihPreset,
  TasbihSession,
  UserSettings,
} from "@/types/database";

export const getUserCategories = cache(
  async (userId: string): Promise<Category[]> => {
    const db = getDb();
    const rows = await db
      .select()
      .from(categories)
      .where(eq(categories.user_id, userId))
      .orderBy(desc(categories.is_default), asc(categories.name));
    return rows as Category[];
  }
);

export const getCategoryDuaCounts = cache(
  async (userId: string): Promise<Record<string, number>> => {
    const db = getDb();
    const rows = await db
      .select({
        category_id: duas.category_id,
        count: sql<number>`count(*)::int`,
      })
      .from(duas)
      .where(eq(duas.user_id, userId))
      .groupBy(duas.category_id);

    const counts: Record<string, number> = {};
    for (const row of rows) {
      if (row.category_id) {
        counts[row.category_id] = row.count;
      }
    }
    return counts;
  }
);

export const getUserDuasWithCategories = cache(
  async (
    userId: string,
    options?: { favoritesOnly?: boolean }
  ): Promise<Dua[]> => {
    const db = getDb();
    const whereClause = options?.favoritesOnly
      ? and(eq(duas.user_id, userId), eq(duas.is_favorite, true))
      : eq(duas.user_id, userId);

    const rows = await db
      .select({
        dua: duas,
        category: categories,
      })
      .from(duas)
      .leftJoin(categories, eq(duas.category_id, categories.id))
      .where(whereClause)
      .orderBy(desc(duas.created_at));

    return rows.map((row) => ({
      ...(row.dua as Dua),
      category: (row.category as Category) ?? null,
    }));
  }
);

export async function getSingleDuaWithCategory(
  userId: string,
  duaId: string
): Promise<Dua | null> {
  const db = getDb();
  const [row] = await db
    .select({
      dua: duas,
      category: categories,
    })
    .from(duas)
    .leftJoin(categories, eq(duas.category_id, categories.id))
    .where(and(eq(duas.id, duaId), eq(duas.user_id, userId)))
    .limit(1);

  if (!row) return null;
  return {
    ...(row.dua as Dua),
    category: (row.category as Category) ?? null,
  };
}

export const getUserReadingHistory = cache(
  async (
    userId: string,
    limitCount?: number
  ): Promise<ReadingHistoryItem[]> => {
    const db = getDb();
    const baseQuery = db
      .select({
        history: readingHistory,
        dua: duas,
        category: categories,
      })
      .from(readingHistory)
      .innerJoin(duas, eq(readingHistory.dua_id, duas.id))
      .leftJoin(categories, eq(duas.category_id, categories.id))
      .where(eq(readingHistory.user_id, userId))
      .orderBy(desc(readingHistory.last_read_at));

    const rows = limitCount ? await baseQuery.limit(limitCount) : await baseQuery;

    return rows.map((row) => ({
      ...(row.history as ReadingHistoryItem),
      dua: {
        ...(row.dua as Dua),
        category: (row.category as Category) ?? null,
      },
    }));
  }
);

export async function recordDuaRead(userId: string, duaId: string) {
  const db = getDb();
  const nowIso = new Date().toISOString();
  await db
    .insert(readingHistory)
    .values({
      user_id: userId,
      dua_id: duaId,
      last_read_at: nowIso,
    })
    .onConflictDoUpdate({
      target: [readingHistory.user_id, readingHistory.dua_id],
      set: { last_read_at: nowIso },
    });
}

export const getUserProfileAndSettings = cache(
  async (
    userId: string
  ): Promise<{
    profile: Profile | null;
    settings: UserSettings | null;
    prayerSettings: PrayerSettings | null;
  }> => {
    // Reuse ensureUserBootstrapped cache if already invoked in the same render pass
    const db = getDb();
    const [[profile], [settings], [prayer]] = await Promise.all([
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

    return {
      profile: (profile as Profile) ?? null,
      settings: (settings as UserSettings) ?? null,
      prayerSettings: (prayer as PrayerSettings) ?? null,
    };
  }
);

export const getUserBootstrappedAndSettings = ensureUserBootstrapped;

export const getTodayTasbihCount = cache(
  async (userId: string): Promise<number> => {
    const db = getDb();
    const now = new Date();
    const startOfTodayIso = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      0,
      0,
      0,
      0
    ).toISOString();

    const [row] = await db
      .select({
        total: sql<number>`coalesce(sum(${tasbihSessions.current_count}), 0)::int`,
      })
      .from(tasbihSessions)
      .where(
        and(
          eq(tasbihSessions.user_id, userId),
          gte(tasbihSessions.updated_at, startOfTodayIso)
        )
      );

    return row?.total ?? 0;
  }
);

export const getUserTasbihData = cache(
  async (
    userId: string
  ): Promise<{
    presets: TasbihPreset[];
    sessions: TasbihSession[];
  }> => {
    const db = getDb();
    const [presets, sessions] = await Promise.all([
      db
        .select()
        .from(tasbihPresets)
        .where(eq(tasbihPresets.user_id, userId))
        .orderBy(desc(tasbihPresets.is_default), asc(tasbihPresets.created_at)),
      db
        .select()
        .from(tasbihSessions)
        .where(eq(tasbihSessions.user_id, userId))
        .orderBy(desc(tasbihSessions.updated_at))
        .limit(40),
    ]);

    return {
      presets: presets as TasbihPreset[],
      sessions: sessions as TasbihSession[],
    };
  }
);

export const getUserAdhkarHistory = cache(
  async (userId: string): Promise<AdhkarProgressRecord[]> => {
    const db = getDb();
    const rows = await db
      .select()
      .from(adhkarProgress)
      .where(eq(adhkarProgress.user_id, userId))
      .orderBy(desc(adhkarProgress.date_key));

    return rows as AdhkarProgressRecord[];
  }
);

export const getUserPushSubscriptionCount = cache(
  async (userId: string): Promise<number> => {
    const db = getDb();
    const [row] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(pushSubscriptions)
      .where(eq(pushSubscriptions.user_id, userId));

    return row?.count ?? 0;
  }
);
