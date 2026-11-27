import type {
  AdhkarProgressRecord,
  AdhkarRoutine,
  Category,
  Dua,
  TasbihPreset,
  TasbihSession,
} from "@/types/database";

export interface OfflineLibrarySnapshot {
  userId: string;
  categories: Category[];
  duas: Dua[];
  tasbihPresets: TasbihPreset[];
  tasbihSessions: TasbihSession[];
  adhkarHistory: AdhkarProgressRecord[];
  dateKey: string;
  timezone: string;
  syncedAt: string;
}

export interface QueuedAdhkarAction {
  id: string;
  date_key: string;
  routine: AdhkarRoutine;
  item_key: string;
  action: "increment" | "decrement" | "complete" | "reset";
  created_at: string;
}

export interface QueuedTasbihSession {
  id: string;
  preset_id: string | null;
  dhikr_title: string;
  arabic_text: string;
  target_count: number;
  current_count: number;
  is_completed: boolean;
  completed_at: string | null;
  created_at: string;
}

const LAST_USER_KEY = "noor:offline:last-user";

function snapshotKey(userId: string) {
  return `noor:offline:snapshot:${userId}`;
}

function adhkarQueueKey(userId: string) {
  return `noor:offline:adhkar-queue:${userId}`;
}

function tasbihQueueKey(userId: string) {
  return `noor:offline:tasbih-queue:${userId}`;
}

export function saveOfflineSnapshot(snapshot: OfflineLibrarySnapshot): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LAST_USER_KEY, snapshot.userId);
    window.localStorage.setItem(
      snapshotKey(snapshot.userId),
      JSON.stringify(snapshot)
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function loadOfflineSnapshot(
  userId?: string | null
): OfflineLibrarySnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const resolvedUser = userId || window.localStorage.getItem(LAST_USER_KEY);
    if (!resolvedUser) return null;
    const raw = window.localStorage.getItem(snapshotKey(resolvedUser));
    if (!raw) return null;
    return JSON.parse(raw) as OfflineLibrarySnapshot;
  } catch {
    return null;
  }
}

export async function fetchAndSaveOfflineSnapshot(): Promise<OfflineLibrarySnapshot | null> {
  if (typeof window === "undefined") return null;
  if (typeof navigator !== "undefined" && !navigator.onLine) return null;
  const res = await fetch("/api/offline/snapshot", { cache: "no-store" });
  if (!res.ok) return null;
  const data = (await res.json()) as OfflineLibrarySnapshot;
  saveOfflineSnapshot(data);
  return data;
}

export function getQueuedAdhkarActions(userId: string): QueuedAdhkarAction[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(adhkarQueueKey(userId));
    return raw ? (JSON.parse(raw) as QueuedAdhkarAction[]) : [];
  } catch {
    return [];
  }
}

export function enqueueAdhkarAction(
  userId: string,
  action: Omit<QueuedAdhkarAction, "id" | "created_at">
): QueuedAdhkarAction[] {
  if (typeof window === "undefined") return [];
  const next: QueuedAdhkarAction[] = [
    ...getQueuedAdhkarActions(userId),
    {
      ...action,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      created_at: new Date().toISOString(),
    },
  ];
  try {
    window.localStorage.setItem(adhkarQueueKey(userId), JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export async function flushAdhkarQueue(userId: string): Promise<number> {
  if (typeof window === "undefined") return 0;
  const queue = getQueuedAdhkarActions(userId);
  if (queue.length === 0) return 0;

  const remaining: QueuedAdhkarAction[] = [];
  let synced = 0;

  for (let i = 0; i < queue.length; i += 1) {
    const item = queue[i];
    try {
      const res = await fetch("/api/adhkar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date_key: item.date_key,
          routine: item.routine,
          item_key: item.item_key,
          action: item.action,
        }),
      });
      if (res.ok) {
        synced += 1;
      } else {
        remaining.push(item);
      }
    } catch {
      remaining.push(...queue.slice(i));
      break;
    }
  }

  try {
    window.localStorage.setItem(
      adhkarQueueKey(userId),
      JSON.stringify(remaining)
    );
  } catch {
    // Ignore
  }
  return synced;
}

export function getQueuedTasbihSessions(userId: string): QueuedTasbihSession[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(tasbihQueueKey(userId));
    return raw ? (JSON.parse(raw) as QueuedTasbihSession[]) : [];
  } catch {
    return [];
  }
}

export function enqueueTasbihSession(
  userId: string,
  entry: Omit<QueuedTasbihSession, "id" | "created_at">
): QueuedTasbihSession[] {
  if (typeof window === "undefined") return [];
  const next: QueuedTasbihSession[] = [
    ...getQueuedTasbihSessions(userId),
    {
      ...entry,
      id: `offline-tasbih-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      created_at: new Date().toISOString(),
    },
  ];
  try {
    window.localStorage.setItem(tasbihQueueKey(userId), JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export async function flushTasbihQueue(userId: string): Promise<number> {
  if (typeof window === "undefined") return 0;
  const queue = getQueuedTasbihSessions(userId);
  if (queue.length === 0) return 0;

  const remaining: QueuedTasbihSession[] = [];
  let synced = 0;

  for (let i = 0; i < queue.length; i += 1) {
    const item = queue[i];
    try {
      const res = await fetch("/api/tasbih/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          preset_id: item.preset_id,
          dhikr_title: item.dhikr_title,
          arabic_text: item.arabic_text,
          target_count: item.target_count,
          current_count: item.current_count,
          is_completed: item.is_completed,
          completed_at: item.completed_at,
        }),
      });
      if (res.ok) {
        synced += 1;
      } else {
        remaining.push(item);
      }
    } catch {
      remaining.push(...queue.slice(i));
      break;
    }
  }

  try {
    window.localStorage.setItem(
      tasbihQueueKey(userId),
      JSON.stringify(remaining)
    );
  } catch {
    // Ignore
  }
  return synced;
}

export function getPendingOfflineCount(userId?: string | null): number {
  if (typeof window === "undefined") return 0;
  const resolved = userId || window.localStorage.getItem(LAST_USER_KEY);
  if (!resolved) return 0;
  return (
    getQueuedAdhkarActions(resolved).length +
    getQueuedTasbihSessions(resolved).length
  );
}

export async function clearUserOfflineData(userId?: string | null): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    const resolved = userId || window.localStorage.getItem(LAST_USER_KEY);
    if (resolved) {
      window.localStorage.removeItem(snapshotKey(resolved));
      window.localStorage.removeItem(adhkarQueueKey(resolved));
      window.localStorage.removeItem(tasbihQueueKey(resolved));
    }
    window.localStorage.removeItem(LAST_USER_KEY);
  } catch {
    // Ignore storage errors
  }
  if ("serviceWorker" in navigator) {
    try {
      const reg = await navigator.serviceWorker.getRegistration("/");
      reg?.active?.postMessage({ type: "CLEAR_USER_CACHE" });
    } catch {
      // Ignore
    }
  }
}
