"use client";

import * as React from "react";
import type { PrayerSettings, UserSettings } from "@/types/database";
import {
  fetchDailyPrayerSchedule,
  getZonedClockParts,
  hhmmToSeconds,
  OBLIGATORY_PRAYERS,
} from "@/lib/prayer/aladhan";
import {
  registerNoorServiceWorker,
  subscribeBrowserToPush,
} from "@/lib/push/client";

/**
 * Registers the Noor Service Worker, synchronizes Web Push subscriptions when granted,
 * and fires fallback in-tab notifications for daily dua reminders and prayer times.
 */
export function ReminderScheduler({
  userSettings,
  prayerSettings,
}: {
  userSettings: UserSettings | null;
  prayerSettings: PrayerSettings | null;
}) {
  const firedKeysRef = React.useRef<Set<string>>(new Set());
  const swRegRef = React.useRef<ServiceWorkerRegistration | null>(null);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    let active = true;

    void registerNoorServiceWorker().then((reg) => {
      if (!active) return;
      swRegRef.current = reg;
      if (
        "Notification" in window &&
        Notification.permission === "granted" &&
        (userSettings?.reminder_enabled || prayerSettings?.notifications_enabled)
      ) {
        void subscribeBrowserToPush();
      }
    });

    return () => {
      active = false;
    };
  }, [userSettings?.reminder_enabled, prayerSettings?.notifications_enabled]);

  React.useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;

    const showLocalNotification = async (
      title: string,
      body: string,
      url: string
    ) => {
      const reg = swRegRef.current;
      if (reg && "showNotification" in reg) {
        await reg.showNotification(title, {
          body,
          icon: "/icon.svg",
          data: { url },
        });
        return;
      }
      new Notification(title, { body });
    };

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
          await showLocalNotification(
            "Noor — Daily Dua Reminder",
            userSettings.reminder_message ||
              "Time for your daily duas and remembrance of Allah.",
            "/adhkar"
          );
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
            const notifySec = (prayerSec - leadSec + 86400) % 86400;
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
              await showLocalNotification(
                `Noor — ${prayer} Reminder`,
                body,
                "/prayer-times"
              );
            }
          }
        } catch {
          // Silently skip if prayer API is unreachable during background tick
        }
      }
    };

    const interval = setInterval(() => void checkReminders(), 30_000);
    return () => clearInterval(interval);
  }, [userSettings, prayerSettings]);

  return null;
}
