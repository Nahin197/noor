import { ADHKAR_CATALOG, getAdhkarItemsByRoutine } from "@/constants/adhkar";
import type { AdhkarProgressRecord, AdhkarRoutine } from "@/types/database";

export interface RoutineProgressSummary {
  routine: AdhkarRoutine;
  completedItems: number;
  totalItems: number;
  completedReps: number;
  totalReps: number;
  percent: number;
  isComplete: boolean;
}

export interface AdhkarStreakStats {
  currentStreak: number;
  bestStreak: number;
  completedDates: string[];
  todayCompletedRoutines: AdhkarRoutine[];
}

export function computeRoutineProgress(
  routine: AdhkarRoutine,
  progressRows: AdhkarProgressRecord[]
): RoutineProgressSummary {
  const catalogItems = getAdhkarItemsByRoutine(routine);
  const byKey = new Map(progressRows.map((row) => [row.item_key, row]));

  let completedItems = 0;
  let completedReps = 0;
  let totalReps = 0;

  for (const item of catalogItems) {
    totalReps += item.targetCount;
    const row = byKey.get(item.key);
    const current = Math.min(row?.current_count ?? 0, item.targetCount);
    completedReps += current;
    if (row && (row.completed_at !== null || current >= item.targetCount)) {
      completedItems += 1;
    }
  }

  const totalItems = catalogItems.length;
  const percent =
    totalReps > 0 ? Math.min(100, Math.round((completedReps / totalReps) * 100)) : 0;

  return {
    routine,
    completedItems,
    totalItems,
    completedReps,
    totalReps,
    percent,
    isComplete: totalItems > 0 && completedItems === totalItems,
  };
}

function addDaysToDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

/**
 * Computes consecutive-day streak across user adhkar progress history.
 * A day counts as completed if at least one full routine (all items in that routine)
 * is completed on that date.
 */
export function computeAdhkarStats(
  progressRows: AdhkarProgressRecord[],
  todayDateKey: string
): AdhkarStreakStats {
  const routineTotals = new Map<AdhkarRoutine, number>([
    ["morning", getAdhkarItemsByRoutine("morning").length],
    ["evening", getAdhkarItemsByRoutine("evening").length],
    ["after_salah", getAdhkarItemsByRoutine("after_salah").length],
  ]);

  const validKeysByRoutine = new Map<AdhkarRoutine, Set<string>>([
    ["morning", new Set(ADHKAR_CATALOG.filter((i) => i.routine === "morning").map((i) => i.key))],
    ["evening", new Set(ADHKAR_CATALOG.filter((i) => i.routine === "evening").map((i) => i.key))],
    ["after_salah", new Set(ADHKAR_CATALOG.filter((i) => i.routine === "after_salah").map((i) => i.key))],
  ]);

  const completedByDateRoutine = new Map<string, Set<string>>();

  for (const row of progressRows) {
    const validSet = validKeysByRoutine.get(row.routine);
    if (!validSet?.has(row.item_key)) continue;
    const isDone = row.completed_at !== null || row.current_count >= row.target_count;
    if (!isDone) continue;

    const bucketKey = `${row.date_key}|${row.routine}`;
    const set = completedByDateRoutine.get(bucketKey) ?? new Set<string>();
    set.add(row.item_key);
    completedByDateRoutine.set(bucketKey, set);
  }

  const completedDateSet = new Set<string>();
  const todayCompletedRoutines: AdhkarRoutine[] = [];

  for (const [bucketKey, itemSet] of completedByDateRoutine.entries()) {
    const [dateKey, routine] = bucketKey.split("|") as [string, AdhkarRoutine];
    const needed = routineTotals.get(routine) ?? 0;
    if (needed > 0 && itemSet.size >= needed) {
      completedDateSet.add(dateKey);
      if (dateKey === todayDateKey) {
        todayCompletedRoutines.push(routine);
      }
    }
  }

  const sortedDates = Array.from(completedDateSet).sort();

  // Compute current streak (anchored at today if complete, otherwise yesterday)
  let currentStreak = 0;
  let cursor = completedDateSet.has(todayDateKey)
    ? todayDateKey
    : addDaysToDateKey(todayDateKey, -1);

  while (completedDateSet.has(cursor)) {
    currentStreak += 1;
    cursor = addDaysToDateKey(cursor, -1);
  }

  // Compute best consecutive streak across all recorded dates
  let bestStreak = 0;
  let running = 0;
  let prevDate: string | null = null;
  for (const dateKey of sortedDates) {
    if (prevDate && addDaysToDateKey(prevDate, 1) === dateKey) {
      running += 1;
    } else {
      running = 1;
    }
    if (running > bestStreak) bestStreak = running;
    prevDate = dateKey;
  }

  return {
    currentStreak,
    bestStreak,
    completedDates: sortedDates,
    todayCompletedRoutines,
  };
}
