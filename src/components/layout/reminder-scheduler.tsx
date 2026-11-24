"use client";

import * as React from "react";
import type { PrayerSettings, UserSettings } from "@/types/database";
import {
  fetchDailyPrayerSchedule,
  getZonedClockParts,
  hhmmToSeconds,
  OBLIGATORY_PRAYERS,
} from "@/lib/prayer/aladhan";

/**
 * Fires browser notifications for daily dua reminders and prayer times
 * while the Noor web application is open in the browser.
 */
export function ReminderScheduler({
  userSettings,
  prayerSettings,
}: {
  userSettings: UserSettings | null;
  prayerSettings: PrayerSettings | null;
}) {
  const firedKeysRef = React.useRef<Set<string>>(new Set());

  React.useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;

    const checkReminders = async () => {
      if (Notification.permission !== "granted") return;

      const now = new Date();

      // 1. Daily Dua Reminder
      if (userSettings?.reminder_enabled && userSettings.reminder_time) {
        const tz =
          userSettings.timezone ||
          Intl.DateTimeFormat().resolvedOptions().timeZone ||
          "Asia/Dhaka";
        const { dateKey, secondsSinceMidnight } = getZonedClockParts(now, tz);
        const targetSec = hhmmToSeconds(userSettings.reminder_time);
        const key = `dua:${dateKey}:${userSettings.reminder_time}`;

        if (
          Math.abs(secondsSinceMidnight - targetSec) < 35 &&
          !firedKeysRef.current.has(key)
        ) {
          firedKeysRef.current.add(key);
          new Notification("Noor — Daily Dua Reminder", {
            body:
              userSettings.reminder_message ||
              "Time for your daily duas and remembrance of Allah.",
          });
        }
      }

      // 2. Prayer Time Reminders
      if (prayerSettings?.notifications_enabled) {
        try {
          const schedule = await fetchDailyPrayerSchedule({
            date: now,
            latitude: prayerSettings.latitude,
            longitude: prayerSettings.longitude,
            timezone: prayerSettings.timezone,
            method: prayerSettings.calculation_method,
            school: prayerSettings.asr_madhhab,
            highLat: prayerSettings.high_latitude_method,
            adjustments: prayerSettings.adjustments,
          });
          const { dateKey, secondsSinceMidnight } = getZonedClockParts(
            now,
            prayerSettings.timezone
          );
          const leadSec = (prayerSettings.notification_lead_minutes ?? 0) * 60;

          for (const prayer of OBLIGATORY_PRAYERS) {
            if (!prayerSettings.prayer_notifications?.[prayer]) continue;
            const prayerSec = hhmmToSeconds(schedule.timings[prayer]);
            const notifySec = prayerSec - leadSec;
            const key = `prayer:${dateKey}:${prayer}:${leadSec}`;

            if (
              Math.abs(secondsSinceMidnight - notifySec) < 35 &&
              !firedKeysRef.current.has(key)
            ) {
              firedKeysRef.current.add(key);
              const body =
                leadSec > 0
                  ? `${prayer} prayer is in ${prayerSettings.notification_lead_minutes} minutes (${schedule.timings[prayer]}).`
                  : `It is time for ${prayer} prayer (${schedule.timings[prayer]}).`;
              new Notification(`Noor — ${prayer} Reminder`, { body });
            }
          }
        } catch {
          // Silently skip if prayer API is unreachable during background tick
        }
      }
    };

    const interval = setInterval(checkReminders, 30_000);
    return () => clearInterval(interval);
  }, [userSettings, prayerSettings]);

  return null;
}
