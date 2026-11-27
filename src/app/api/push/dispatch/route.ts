import { NextResponse } from "next/server";
import { eq, inArray } from "drizzle-orm";
import { getDb } from "@/db";
import {
  notificationDispatchLogs,
  prayerSettings,
  pushSubscriptions,
  userSettings,
} from "@/db/schema";
import {
  cleanAlAdhanTime,
  applyMinuteOffset,
  getZonedClockParts,
  hhmmToSeconds,
  OBLIGATORY_PRAYERS,
} from "@/lib/prayer/aladhan";
import {
  buildPushPrayerMessage,
  isTargetWithinDispatchWindow,
} from "@/lib/push/dispatch-logic";
import { getVapidConfig, sendWebPushNotification } from "@/lib/push/web-push";
import type { PrayerName } from "@/types/database";

function isAuthorizedCron(request: Request): boolean {
  const cronSecret = process.env.CRON_SECRET?.trim();
  if (!cronSecret) {
    return process.env.NODE_ENV !== "production";
  }
  const authHeader = request.headers.get("authorization");
  return authHeader === `Bearer ${cronSecret}`;
}

async function fetchTimingsForDispatch(params: {
  dateStr: string;
  latitude: number;
  longitude: number;
  method: number;
  school: number;
  highLat: number;
  adjustments: Record<PrayerName, number>;
}): Promise<Record<PrayerName, string> | null> {
  const url = `https://api.aladhan.com/v1/timings/${params.dateStr}?latitude=${params.latitude}&longitude=${params.longitude}&method=${params.method}&school=${params.school}&latitudeAdjustmentMethod=${params.highLat}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) return null;
  const json = await res.json();
  const raw = json?.data?.timings;
  if (!raw) return null;

  return {
    Fajr: applyMinuteOffset(
      cleanAlAdhanTime(raw.Fajr),
      params.adjustments.Fajr ?? 0
    ),
    Sunrise: applyMinuteOffset(
      cleanAlAdhanTime(raw.Sunrise),
      params.adjustments.Sunrise ?? 0
    ),
    Dhuhr: applyMinuteOffset(
      cleanAlAdhanTime(raw.Dhuhr),
      params.adjustments.Dhuhr ?? 0
    ),
    Asr: applyMinuteOffset(
      cleanAlAdhanTime(raw.Asr),
      params.adjustments.Asr ?? 0
    ),
    Maghrib: applyMinuteOffset(
      cleanAlAdhanTime(raw.Maghrib),
      params.adjustments.Maghrib ?? 0
    ),
    Isha: applyMinuteOffset(
      cleanAlAdhanTime(raw.Isha),
      params.adjustments.Isha ?? 0
    ),
  };
}

async function runDispatch(request: Request) {
  if (!isAuthorizedCron(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const vapid = getVapidConfig();
  if (!vapid.configured) {
    return NextResponse.json(
      {
        skipped: true,
        reason: "VAPID keys not configured.",
      },
      { status: 200 }
    );
  }

  const db = getDb();
  const subs = await db.select().from(pushSubscriptions);
  if (subs.length === 0) {
    return NextResponse.json({ sent: 0, usersChecked: 0 });
  }

  const userIds = Array.from(new Set(subs.map((s) => s.user_id)));
  const [uSettingsRows, pSettingsRows, existingLogs] = await Promise.all([
    db
      .select()
      .from(userSettings)
      .where(inArray(userSettings.user_id, userIds)),
    db
      .select()
      .from(prayerSettings)
      .where(inArray(prayerSettings.user_id, userIds)),
    db
      .select()
      .from(notificationDispatchLogs)
      .where(inArray(notificationDispatchLogs.user_id, userIds)),
  ]);

  const uSettingsByUser = new Map(uSettingsRows.map((u) => [u.user_id, u]));
  const pSettingsByUser = new Map(pSettingsRows.map((p) => [p.user_id, p]));
  const sentKeysByUser = new Map<string, Set<string>>();
  for (const log of existingLogs) {
    const set = sentKeysByUser.get(log.user_id) ?? new Set<string>();
    set.add(log.dispatch_key);
    sentKeysByUser.set(log.user_id, set);
  }

  const now = new Date();
  let totalSent = 0;
  const aladhanCache = new Map<string, Record<PrayerName, string> | null>();

  for (const userId of userIds) {
    const userSubs = subs.filter((s) => s.user_id === userId);
    const sentSet = sentKeysByUser.get(userId) ?? new Set<string>();
    const notificationsToSend: {
      dispatchKey: string;
      title: string;
      body: string;
      url: string;
    }[] = [];

    const uSet = uSettingsByUser.get(userId);
    if (uSet?.reminder_enabled && uSet.reminder_time) {
      const tz = uSet.timezone || "Asia/Dhaka";
      const { dateKey, secondsSinceMidnight } = getZonedClockParts(now, tz);
      const targetSec = hhmmToSeconds(uSet.reminder_time);
      const dispatchKey = `dua:${dateKey}:${uSet.reminder_time}`;

      if (
        !sentSet.has(dispatchKey) &&
        isTargetWithinDispatchWindow(secondsSinceMidnight, targetSec, 180)
      ) {
        notificationsToSend.push({
          dispatchKey,
          title: "Noor — Daily Dua Reminder",
          body:
            uSet.reminder_message ||
            "Time for your daily duas and remembrance of Allah.",
          url: "/adhkar",
        });
      }
    }

    const pSet = pSettingsByUser.get(userId);
    if (pSet?.notifications_enabled) {
      const { dateKey, secondsSinceMidnight } = getZonedClockParts(
        now,
        pSet.timezone
      );
      const [y, m, d] = dateKey.split("-");
      const aladhanDateStr = `${d}-${m}-${y}`;
      const cacheKey = `${aladhanDateStr}|${pSet.latitude}|${pSet.longitude}|${pSet.calculation_method}|${pSet.asr_madhhab}|${pSet.high_latitude_method}|${JSON.stringify(pSet.adjustments)}`;

      let timings = aladhanCache.get(cacheKey);
      if (timings === undefined) {
        timings = await fetchTimingsForDispatch({
          dateStr: aladhanDateStr,
          latitude: pSet.latitude,
          longitude: pSet.longitude,
          method: pSet.calculation_method,
          school: pSet.asr_madhhab,
          highLat: pSet.high_latitude_method,
          adjustments: pSet.adjustments,
        }).catch(() => null);
        aladhanCache.set(cacheKey, timings);
      }

      if (timings) {
        const leadMinutes = pSet.notification_lead_minutes ?? 0;
        const leadSec = leadMinutes * 60;

        for (const prayer of OBLIGATORY_PRAYERS) {
          if (!pSet.prayer_notifications?.[prayer]) continue;
          const prayerSec = hhmmToSeconds(timings[prayer]);
          const notifySec = (prayerSec - leadSec + 86400) % 86400;
          const dispatchKey = `prayer:${dateKey}:${prayer}:${leadMinutes}`;

          if (
            !sentSet.has(dispatchKey) &&
            isTargetWithinDispatchWindow(secondsSinceMidnight, notifySec, 180)
          ) {
            const msg = buildPushPrayerMessage(
              prayer,
              timings[prayer],
              leadMinutes
            );
            notificationsToSend.push({
              dispatchKey,
              title: msg.title,
              body: msg.body,
              url: "/prayer-times",
            });
          }
        }
      }
    }

    for (const item of notificationsToSend) {
      let deliveredAny = false;
      for (const sub of userSubs) {
        const res = await sendWebPushNotification(sub, {
          title: item.title,
          body: item.body,
          url: item.url,
          tag: item.dispatchKey,
        });
        if (res.ok) {
          deliveredAny = true;
          totalSent += 1;
        } else if (res.expired) {
          await db
            .delete(pushSubscriptions)
            .where(eq(pushSubscriptions.id, sub.id));
        }
      }

      if (deliveredAny) {
        await db
          .insert(notificationDispatchLogs)
          .values({
            user_id: userId,
            dispatch_key: item.dispatchKey,
          })
          .onConflictDoNothing();
      }
    }
  }

  return NextResponse.json({
    sent: totalSent,
    usersChecked: userIds.length,
  });
}

export async function GET(request: Request) {
  return runDispatch(request);
}

export async function POST(request: Request) {
  return runDispatch(request);
}
