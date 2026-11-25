import { and, desc, eq, asc } from "drizzle-orm";
import { getDb } from "@/db";
import {
  categories,
  duas,
  prayerSettings,
  profiles,
  readingHistory,
  tasbihPresets,
  tasbihSessions,
  userSettings,
} from "@/db/schema";
import type {
  Category,
  Dua,
  PrayerSettings,
  Profile,
  ReadingHistoryItem,
  TasbihPreset,
  TasbihSession,
  UserSettings,
} from "@/types/database";

export async function getUserCategories(userId: string): Promise<Category[]> {
  const db = getDb();
  const rows = await db
    .select()
    .from(categories)
    .where(eq(categories.user_id, userId))
    .orderBy(desc(categories.is_default), asc(categories.name));
  return rows as Category[];
}

export async function getUserDuasWithCategories(
  userId: string,
  options?: { favoritesOnly?: boolean }
): Promise<Dua[]> {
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

export async function getUserReadingHistory(
  userId: string,
  limitCount?: number
): Promise<ReadingHistoryItem[]> {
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

export async function getUserProfileAndSettings(userId: string): Promise<{
  profile: Profile | null;
  settings: UserSettings | null;
  prayerSettings: PrayerSettings | null;
}> {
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

export async function getUserTasbihData(userId: string): Promise<{
  presets: TasbihPreset[];
  sessions: TasbihSession[];
}> {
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
