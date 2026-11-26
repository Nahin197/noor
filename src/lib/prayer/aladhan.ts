import type {
  ClockFormat,
  ObligatoryPrayerName,
  PrayerAdjustments,
  PrayerName,
} from "@/types/database";

export interface PrayerScheduleDay {
  dateReadable: string; // e.g., "25 Nov 2026"
  gregorianDate: string; // DD-MM-YYYY
  hijriDate: string; // e.g., "15 Jumada al-Akhirah 1448"
  timezone: string;
  methodName: string;
  timings: Record<PrayerName, string>; // "HH:MM" 24-hour
}

export interface NextPrayerInfo {
  nextPrayer: ObligatoryPrayerName;
  nextPrayerTime: string; // "HH:MM"
  isTomorrow: boolean;
  secondsRemaining: number;
  countdownFormatted: string; // "HH:MM:SS"
  statuses: Record<PrayerName, "passed" | "next" | "upcoming">;
}

export const PRAYER_ORDER: PrayerName[] = [
  "Fajr",
  "Sunrise",
  "Dhuhr",
  "Asr",
  "Maghrib",
  "Isha",
];

export const OBLIGATORY_PRAYERS: ObligatoryPrayerName[] = [
  "Fajr",
  "Dhuhr",
  "Asr",
  "Maghrib",
  "Isha",
];

/**
 * Strips timezone suffixes like "05:02 (+06)" -> "05:02".
 */
export function cleanAlAdhanTime(raw: string): string {
  const match = raw.match(/(\d{1,2}):(\d{2})/);
  if (!match) return "00:00";
  const hours = match[1].padStart(2, "0");
  const minutes = match[2].padStart(2, "0");
  return `${hours}:${minutes}`;
}

/**
 * Applies manual minute adjustments cleanly within a 24h day.
 */
export function applyMinuteOffset(hhmm: string, offsetMinutes: number): string {
  const [hStr, mStr] = hhmm.split(":");
  const totalMinutes =
    (((Number(hStr) * 60 + Number(mStr) + offsetMinutes) % 1440) + 1440) % 1440;
  const h = Math.floor(totalMinutes / 60)
    .toString()
    .padStart(2, "0");
  const m = (totalMinutes % 60).toString().padStart(2, "0");
  return `${h}:${m}`;
}

export function formatPrayerClock(hhmm: string, format: ClockFormat): string {
  if (format === "24h") return hhmm;
  const [hStr, mStr] = hhmm.split(":");
  const h24 = Number(hStr);
  const period = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${mStr} ${period}`;
}

/**
 * Returns local wall-clock seconds since midnight and YYYY-MM-DD date string in a target IANA timezone.
 */
export function getZonedClockParts(
  now: Date,
  timezone: string
): { dateKey: string; secondsSinceMidnight: number; readableDate: string } {
  try {
    const formatter = new Intl.DateTimeFormat("en-CA", {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const map: Record<string, string> = {};
    for (const part of parts) {
      map[part.type] = part.value;
    }
    const hour = Number(map.hour === "24" ? "0" : map.hour);
    const minute = Number(map.minute);
    const second = Number(map.second);
    const dateKey = `${map.year}-${map.month}-${map.day}`;

    const readableDate = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(now);

    return {
      dateKey,
      secondsSinceMidnight: hour * 3600 + minute * 60 + second,
      readableDate,
    };
  } catch {
    const h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();
    return {
      dateKey: now.toISOString().slice(0, 10),
      secondsSinceMidnight: h * 3600 + m * 60 + s,
      readableDate: now.toDateString(),
    };
  }
}

export function hhmmToSeconds(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 3600 + m * 60;
}

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600)
    .toString()
    .padStart(2, "0");
  const mins = Math.floor((safe % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const secs = (safe % 60).toString().padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
}

/**
 * Determines the next obligatory prayer (never treating Sunrise as an obligatory prayer),
 * handles midnight/post-Isha transitions to tomorrow's Fajr, and computes all prayer statuses.
 */
export function calculateNextPrayer(
  todayTimings: Record<PrayerName, string>,
  now: Date,
  timezone: string,
  tomorrowFajr?: string
): NextPrayerInfo {
  const { secondsSinceMidnight } = getZonedClockParts(now, timezone);

  let nextPrayer: ObligatoryPrayerName = "Fajr";
  let nextPrayerTime = tomorrowFajr ?? todayTimings.Fajr;
  let isTomorrow = true;
  let secondsRemaining = 0;

  for (const prayer of OBLIGATORY_PRAYERS) {
    const targetSec = hhmmToSeconds(todayTimings[prayer]);
    if (targetSec > secondsSinceMidnight) {
      nextPrayer = prayer;
      nextPrayerTime = todayTimings[prayer];
      isTomorrow = false;
      secondsRemaining = targetSec - secondsSinceMidnight;
      break;
    }
  }

  if (isTomorrow) {
    const nextFajrSec = hhmmToSeconds(nextPrayerTime);
    secondsRemaining = 86400 - secondsSinceMidnight + nextFajrSec;
  }

  const statuses = {} as Record<PrayerName, "passed" | "next" | "upcoming">;
  for (const prayer of PRAYER_ORDER) {
    if (!isTomorrow && prayer === nextPrayer) {
      statuses[prayer] = "next";
    } else if (hhmmToSeconds(todayTimings[prayer]) <= secondsSinceMidnight) {
      statuses[prayer] = "passed";
    } else {
      statuses[prayer] = "upcoming";
    }
  }

  return {
    nextPrayer,
    nextPrayerTime,
    isTomorrow,
    secondsRemaining,
    countdownFormatted: formatCountdown(secondsRemaining),
    statuses,
  };
}

export function buildPrayerCacheKey(params: {
  dateStr: string;
  latitude: number;
  longitude: number;
  method: number;
  school: 0 | 1;
  highLat: 0 | 1 | 2 | 3;
  adjustments: PrayerAdjustments;
}): string {
  const adj = `${params.adjustments.Fajr},${params.adjustments.Sunrise},${params.adjustments.Dhuhr},${params.adjustments.Asr},${params.adjustments.Maghrib},${params.adjustments.Isha}`;
  return `noor:prayer:${params.dateStr}:${params.latitude.toFixed(4)}:${params.longitude.toFixed(4)}:${params.method}:${params.school}:${params.highLat}:${adj}`;
}

function parseAlAdhanDay(
  data: {
    timings: Record<string, string>;
    date: {
      readable: string;
      gregorian: { date: string };
      hijri: { date: string; day: string; month: { en: string }; year: string };
    };
    meta: { timezone: string; method?: { name?: string } };
  },
  adjustments: PrayerAdjustments
): PrayerScheduleDay {
  const raw = data.timings;
  const timings: Record<PrayerName, string> = {
    Fajr: applyMinuteOffset(cleanAlAdhanTime(raw.Fajr), adjustments.Fajr),
    Sunrise: applyMinuteOffset(cleanAlAdhanTime(raw.Sunrise), adjustments.Sunrise),
    Dhuhr: applyMinuteOffset(cleanAlAdhanTime(raw.Dhuhr), adjustments.Dhuhr),
    Asr: applyMinuteOffset(cleanAlAdhanTime(raw.Asr), adjustments.Asr),
    Maghrib: applyMinuteOffset(cleanAlAdhanTime(raw.Maghrib), adjustments.Maghrib),
    Isha: applyMinuteOffset(cleanAlAdhanTime(raw.Isha), adjustments.Isha),
  };

  const h = data.date.hijri;
  return {
    dateReadable: data.date.readable,
    gregorianDate: data.date.gregorian.date,
    hijriDate: `${h.day} ${h.month.en} ${h.year} AH`,
    timezone: data.meta.timezone,
    methodName: data.meta.method?.name ?? "Calculated",
    timings,
  };
}

export function toAlAdhanDateParam(date: Date, timezone: string): string {
  const { dateKey } = getZonedClockParts(date, timezone);
  const [y, m, d] = dateKey.split("-");
  return `${d}-${m}-${y}`;
}

const memoryScheduleCache = new Map<string, PrayerScheduleDay>();
const inflightScheduleRequests = new Map<string, Promise<PrayerScheduleDay>>();

export async function fetchDailyPrayerSchedule(params: {
  date: Date;
  latitude: number;
  longitude: number;
  timezone: string;
  method: number;
  school: 0 | 1;
  highLat: 0 | 1 | 2 | 3;
  adjustments: PrayerAdjustments;
}): Promise<PrayerScheduleDay> {
  const dateParam = toAlAdhanDateParam(params.date, params.timezone);
  const cacheKey = buildPrayerCacheKey({
    dateStr: dateParam,
    latitude: params.latitude,
    longitude: params.longitude,
    method: params.method,
    school: params.school,
    highLat: params.highLat,
    adjustments: params.adjustments,
  });

  const memHit = memoryScheduleCache.get(cacheKey);
  if (memHit) {
    return memHit;
  }

  if (typeof window !== "undefined") {
    try {
      const cached = window.localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as PrayerScheduleDay;
        memoryScheduleCache.set(cacheKey, parsed);
        return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
  }

  const inflight = inflightScheduleRequests.get(cacheKey);
  if (inflight) {
    return inflight;
  }

  const requestPromise = (async () => {
    const url = new URL(`https://api.aladhan.com/v1/timings/${dateParam}`);
    url.searchParams.set("latitude", String(params.latitude));
    url.searchParams.set("longitude", String(params.longitude));
    url.searchParams.set("method", String(params.method));
    url.searchParams.set("school", String(params.school));
    url.searchParams.set("latitudeAdjustmentMethod", String(params.highLat));
    url.searchParams.set("timezonestring", params.timezone);

    const res = await fetch(url.toString(), { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Prayer API request failed (${res.status})`);
    }
    const json = await res.json();
    if (json.code !== 200 || !json.data) {
      throw new Error("Unexpected response from AlAdhan Prayer Times API");
    }

    const parsed = parseAlAdhanDay(json.data, params.adjustments);
    memoryScheduleCache.set(cacheKey, parsed);

    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(cacheKey, JSON.stringify(parsed));
      } catch {
        // Ignore quota errors
      }
    }

    return parsed;
  })().finally(() => {
    inflightScheduleRequests.delete(cacheKey);
  });

  inflightScheduleRequests.set(cacheKey, requestPromise);
  return requestPromise;
}

const memoryMonthlyCache = new Map<string, PrayerScheduleDay[]>();

export async function fetchMonthlyPrayerCalendar(params: {
  year: number;
  month: number; // 1-12
  latitude: number;
  longitude: number;
  timezone: string;
  method: number;
  school: 0 | 1;
  highLat: 0 | 1 | 2 | 3;
  adjustments: PrayerAdjustments;
}): Promise<PrayerScheduleDay[]> {
  const adj = `${params.adjustments.Fajr},${params.adjustments.Sunrise},${params.adjustments.Dhuhr},${params.adjustments.Asr},${params.adjustments.Maghrib},${params.adjustments.Isha}`;
  const monthlyKey = `${params.year}-${params.month}:${params.latitude.toFixed(4)}:${params.longitude.toFixed(4)}:${params.method}:${params.school}:${params.highLat}:${adj}`;
  const hit = memoryMonthlyCache.get(monthlyKey);
  if (hit) return hit;

  const url = new URL(
    `https://api.aladhan.com/v1/calendar/${params.year}/${params.month}`
  );
  url.searchParams.set("latitude", String(params.latitude));
  url.searchParams.set("longitude", String(params.longitude));
  url.searchParams.set("method", String(params.method));
  url.searchParams.set("school", String(params.school));
  url.searchParams.set("latitudeAdjustmentMethod", String(params.highLat));
  url.searchParams.set("timezonestring", params.timezone);

  const res = await fetch(url.toString(), { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Monthly prayer calendar request failed (${res.status})`);
  }
  const json = await res.json();
  if (json.code !== 200 || !Array.isArray(json.data)) {
    throw new Error("Unexpected monthly calendar response from AlAdhan API");
  }

  const parsed = json.data.map((day: Parameters<typeof parseAlAdhanDay>[0]) =>
    parseAlAdhanDay(day, params.adjustments)
  );
  memoryMonthlyCache.set(monthlyKey, parsed);
  return parsed;
}
