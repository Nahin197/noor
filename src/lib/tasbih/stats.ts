import type { TasbihSession } from "@/types/database";

export interface TasbihStatsSummary {
  todayCount: number;
  weeklyCount: number;
  completedSessionsCount: number;
  totalRecordedCount: number;
}

/**
 * Computes today's total Dhikr count, 7-day weekly count, and completed sessions count
 * using the user's local calendar day boundaries.
 */
export function computeTasbihStats(
  sessions: Pick<
    TasbihSession,
    "current_count" | "is_completed" | "started_at" | "updated_at" | "completed_at"
  >[],
  now: Date = new Date()
): TasbihStatsSummary {
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    0,
    0,
    0,
    0
  ).getTime();

  const startOfWeek = startOfToday - 6 * 24 * 60 * 60 * 1000;

  let todayCount = 0;
  let weeklyCount = 0;
  let completedSessionsCount = 0;
  let totalRecordedCount = 0;

  for (const session of sessions) {
    const count = Math.max(0, session.current_count ?? 0);
    totalRecordedCount += count;
    if (session.is_completed) {
      completedSessionsCount += 1;
    }

    const timestamp = new Date(
      session.completed_at ?? session.updated_at ?? session.started_at
    ).getTime();

    if (!Number.isNaN(timestamp)) {
      if (timestamp >= startOfToday) {
        todayCount += count;
      }
      if (timestamp >= startOfWeek) {
        weeklyCount += count;
      }
    }
  }

  return {
    todayCount,
    weeklyCount,
    completedSessionsCount,
    totalRecordedCount,
  };
}
