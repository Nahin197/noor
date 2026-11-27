"use client";

import * as React from "react";
import {
  Bell,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  LocateFixed,
  MapPin,
  RefreshCw,
  SlidersHorizontal,
} from "lucide-react";
import {
  CALCULATION_METHODS,
  DEFAULT_PRAYER_ADJUSTMENTS,
  DEFAULT_PRAYER_NOTIFICATIONS,
  DEFAULT_PRAYER_SETTINGS,
  HIGH_LATITUDE_METHODS,
} from "@/constants/defaults";
import {
  getCitiesByCountry,
  getCountries,
  PRESET_LOCATIONS,
} from "@/constants/locations";
import {
  calculateNextPrayer,
  fetchDailyPrayerSchedule,
  fetchMonthlyPrayerCalendar,
  formatPrayerClock,
  getZonedClockParts,
  OBLIGATORY_PRAYERS,
  PRAYER_ORDER,
  type PrayerScheduleDay,
} from "@/lib/prayer/aladhan";
import type {
  ObligatoryPrayerName,
  PrayerName,
  PrayerSettings,
} from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/form-controls";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils/cn";
import { localizePrayerName } from "@/constants/i18n";
import { useLanguage } from "@/components/providers/language-provider";
import { QiblaCompass } from "@/components/prayer/qibla-compass";
import {
  subscribeBrowserToPush,
  unsubscribeBrowserFromPush,
} from "@/lib/push/client";

export function PrayerTimesClient({
  userId,
  initialSettings,
}: {
  userId: string;
  initialSettings: PrayerSettings | null;
}) {
  const { toast } = useToast();
  const { lang, t } = useLanguage();

  const [settings, setSettings] = React.useState<PrayerSettings>(() => ({
    id: initialSettings?.id ?? "",
    user_id: userId,
    country: initialSettings?.country ?? DEFAULT_PRAYER_SETTINGS.country,
    city: initialSettings?.city ?? DEFAULT_PRAYER_SETTINGS.city,
    latitude: initialSettings?.latitude ?? DEFAULT_PRAYER_SETTINGS.latitude,
    longitude: initialSettings?.longitude ?? DEFAULT_PRAYER_SETTINGS.longitude,
    timezone: initialSettings?.timezone ?? DEFAULT_PRAYER_SETTINGS.timezone,
    calculation_method:
      initialSettings?.calculation_method ??
      DEFAULT_PRAYER_SETTINGS.calculation_method,
    asr_madhhab:
      initialSettings?.asr_madhhab ?? DEFAULT_PRAYER_SETTINGS.asr_madhhab,
    high_latitude_method:
      initialSettings?.high_latitude_method ??
      DEFAULT_PRAYER_SETTINGS.high_latitude_method,
    adjustments:
      initialSettings?.adjustments ?? DEFAULT_PRAYER_ADJUSTMENTS,
    clock_format:
      initialSettings?.clock_format ?? DEFAULT_PRAYER_SETTINGS.clock_format,
    notifications_enabled:
      initialSettings?.notifications_enabled ??
      DEFAULT_PRAYER_SETTINGS.notifications_enabled,
    prayer_notifications:
      initialSettings?.prayer_notifications ?? DEFAULT_PRAYER_NOTIFICATIONS,
    notification_lead_minutes:
      initialSettings?.notification_lead_minutes ??
      DEFAULT_PRAYER_SETTINGS.notification_lead_minutes,
    created_at: initialSettings?.created_at ?? "",
    updated_at: initialSettings?.updated_at ?? "",
  }));

  const [now, setNow] = React.useState<Date>(() => new Date());
  const [todaySchedule, setTodaySchedule] =
    React.useState<PrayerScheduleDay | null>(null);
  const [tomorrowSchedule, setTomorrowSchedule] =
    React.useState<PrayerScheduleDay | null>(null);
  const [loadingToday, setLoadingToday] = React.useState(true);
  const [todayError, setTodayError] = React.useState<string | null>(null);

  const [activeTab, setActiveTab] = React.useState<
    "today" | "qibla" | "calendar" | "settings"
  >("today");

  // Monthly calendar state
  const [calYear, setCalYear] = React.useState(() => new Date().getFullYear());
  const [calMonth, setCalMonth] = React.useState(
    () => new Date().getMonth() + 1
  );
  const [monthlyDays, setMonthlyDays] = React.useState<PrayerScheduleDay[]>([]);
  const [loadingCal, setLoadingCal] = React.useState(false);
  const [calError, setCalError] = React.useState<string | null>(null);

  const [savingSettings, setSavingSettings] = React.useState(false);
  const [detectingLoc, setDetectingLoc] = React.useState(false);

  const countries = React.useMemo(() => getCountries(), []);
  const citiesForCountry = React.useMemo(
    () => getCitiesByCountry(settings.country),
    [settings.country]
  );

  // 1-second live tick + detect midnight date transition in target timezone
  const currentDateKey = React.useMemo(
    () => getZonedClockParts(now, settings.timezone).dateKey,
    [now, settings.timezone]
  );

  React.useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const loadTodayAndTomorrow = React.useCallback(async () => {
    setLoadingToday(true);
    setTodayError(null);
    try {
      const todayDate = new Date();
      const todayData = await fetchDailyPrayerSchedule({
        date: todayDate,
        latitude: settings.latitude,
        longitude: settings.longitude,
        timezone: settings.timezone,
        method: settings.calculation_method,
        school: settings.asr_madhhab,
        highLat: settings.high_latitude_method,
        adjustments: settings.adjustments,
      });

      setTodaySchedule(todayData);
      setLoadingToday(false);

      // Fetch tomorrow's Fajr non-blockingly so UI renders immediately
      const tomorrowDate = new Date(todayDate.getTime() + 86400 * 1000);
      const tomorrowData = await fetchDailyPrayerSchedule({
        date: tomorrowDate,
        latitude: settings.latitude,
        longitude: settings.longitude,
        timezone: settings.timezone,
        method: settings.calculation_method,
        school: settings.asr_madhhab,
        highLat: settings.high_latitude_method,
        adjustments: settings.adjustments,
      });
      setTomorrowSchedule(tomorrowData);
    } catch (err) {
      setTodayError(
        err instanceof Error
          ? err.message
          : "Unable to fetch live prayer times."
      );
      setLoadingToday(false);
    }
  }, [
    settings.latitude,
    settings.longitude,
    settings.timezone,
    settings.calculation_method,
    settings.asr_madhhab,
    settings.high_latitude_method,
    settings.adjustments,
  ]);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadTodayAndTomorrow();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadTodayAndTomorrow, currentDateKey]);

  const loadCalendar = React.useCallback(async () => {
    setLoadingCal(true);
    setCalError(null);
    try {
      const days = await fetchMonthlyPrayerCalendar({
        year: calYear,
        month: calMonth,
        latitude: settings.latitude,
        longitude: settings.longitude,
        timezone: settings.timezone,
        method: settings.calculation_method,
        school: settings.asr_madhhab,
        highLat: settings.high_latitude_method,
        adjustments: settings.adjustments,
      });
      setMonthlyDays(days);
    } catch (err) {
      setCalError(
        err instanceof Error ? err.message : "Failed to load monthly timetable."
      );
    } finally {
      setLoadingCal(false);
    }
  }, [
    calYear,
    calMonth,
    settings.latitude,
    settings.longitude,
    settings.timezone,
    settings.calculation_method,
    settings.asr_madhhab,
    settings.high_latitude_method,
    settings.adjustments,
  ]);

  React.useEffect(() => {
    if (activeTab !== "calendar") return;
    const timer = window.setTimeout(() => {
      void loadCalendar();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [activeTab, loadCalendar]);

  const persistPrayerSettings = async (next: PrayerSettings) => {
    setSavingSettings(true);
    try {
      const res = await fetch("/api/prayer-settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          country: next.country,
          city: next.city,
          latitude: next.latitude,
          longitude: next.longitude,
          timezone: next.timezone,
          calculation_method: next.calculation_method,
          asr_madhhab: next.asr_madhhab,
          high_latitude_method: next.high_latitude_method,
          adjustments: next.adjustments,
          clock_format: next.clock_format,
          notifications_enabled: next.notifications_enabled,
          prayer_notifications: next.prayer_notifications,
          notification_lead_minutes: next.notification_lead_minutes,
        }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.error || "Could not save prayer settings.");
      }
      toast({
        title: "Prayer settings saved",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Failed to save prayer settings",
        description: err instanceof Error ? err.message : "Try again.",
        variant: "error",
      });
    } finally {
      setSavingSettings(false);
    }
  };

  const handleDetectLocation = () => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      toast({
        title: "Geolocation unavailable",
        description: "Please select your country and city manually.",
        variant: "error",
      });
      return;
    }

    setDetectingLoc(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const detectedTz =
          Intl.DateTimeFormat().resolvedOptions().timeZone || settings.timezone;
        const next: PrayerSettings = {
          ...settings,
          country: "Detected Location",
          city: `${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}`,
          latitude: Number(pos.coords.latitude.toFixed(4)),
          longitude: Number(pos.coords.longitude.toFixed(4)),
          timezone: detectedTz,
        };
        setSettings(next);
        void persistPrayerSettings(next);
        setDetectingLoc(false);
      },
      (err) => {
        setDetectingLoc(false);
        toast({
          title: "Location permission declined",
          description:
            err.message || "You can still choose your city manually.",
          variant: "error",
        });
      },
      { timeout: 10000 }
    );
  };

  const handleCountryChange = (newCountry: string) => {
    const cityList = getCitiesByCountry(newCountry);
    const first = cityList[0] ?? PRESET_LOCATIONS[0];
    const next: PrayerSettings = {
      ...settings,
      country: newCountry,
      city: first.city,
      latitude: first.latitude,
      longitude: first.longitude,
      timezone: first.timezone,
      calculation_method: first.defaultMethod ?? settings.calculation_method,
    };
    setSettings(next);
    void persistPrayerSettings(next);
  };

  const handleCityChange = (newCity: string) => {
    const found = PRESET_LOCATIONS.find(
      (loc) => loc.country === settings.country && loc.city === newCity
    );
    if (!found) return;
    const next: PrayerSettings = {
      ...settings,
      city: found.city,
      latitude: found.latitude,
      longitude: found.longitude,
      timezone: found.timezone,
      calculation_method: found.defaultMethod ?? settings.calculation_method,
    };
    setSettings(next);
    void persistPrayerSettings(next);
  };

  const handleToggleAllNotifications = async (enabled: boolean) => {
    if (enabled && typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "default") {
        const perm = await Notification.requestPermission();
        if (perm !== "granted") {
          toast({
            title: "Permission required",
            description:
              "Please grant browser notification permission to receive prayer reminders.",
            variant: "error",
          });
          return;
        }
      } else if (Notification.permission === "denied") {
        toast({
          title: "Notifications blocked",
          description: "Allow notifications for Noor in your browser settings.",
          variant: "error",
        });
        return;
      }
    }

    const next = { ...settings, notifications_enabled: enabled };
    setSettings(next);
    if (enabled) {
      void subscribeBrowserToPush();
    } else {
      void unsubscribeBrowserFromPush();
    }
    void persistPrayerSettings(next);
  };

  const nextPrayerInfo = React.useMemo(() => {
    if (!todaySchedule) return null;
    return calculateNextPrayer(
      todaySchedule.timings,
      now,
      settings.timezone,
      tomorrowSchedule?.timings.Fajr
    );
  }, [todaySchedule, tomorrowSchedule, now, settings.timezone]);

  const { readableDate } = React.useMemo(
    () => getZonedClockParts(now, settings.timezone),
    [now, settings.timezone]
  );

  const selectedMethodName =
    CALCULATION_METHODS.find((m) => m.id === settings.calculation_method)
      ?.name ?? todaySchedule?.methodName ?? "AlAdhan";

  const monthLabel = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(calYear, calMonth - 1, 1));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-foreground">
            {t.prayer.title}
          </h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {settings.city}, {settings.country}
            </span>
            <span>•</span>
            <span>{readableDate}</span>
            {todaySchedule?.hijriDate && (
              <>
                <span>•</span>
                <span className="font-medium text-accent">
                  {todaySchedule.hijriDate}
                </span>
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant={activeTab === "today" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("today")}
          >
            <Clock className="h-4 w-4" />
            {t.prayer.today}
          </Button>
          <Button
            type="button"
            variant={activeTab === "qibla" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("qibla")}
          >
            <Compass className="h-4 w-4" />
            {t.prayer.qiblaTab}
          </Button>
          <Button
            type="button"
            variant={activeTab === "calendar" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("calendar")}
          >
            <Calendar className="h-4 w-4" />
            {t.prayer.monthlyCalendar}
          </Button>
          <Button
            type="button"
            variant={activeTab === "settings" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("settings")}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {t.prayer.locationCalculation}
          </Button>
        </div>
      </div>

      {/* Hero Next Prayer Card */}
      {loadingToday && !todaySchedule ? (
        <Skeleton className="h-44 w-full rounded-3xl" />
      ) : todayError ? (
        <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-6">
          <p className="text-sm font-medium text-destructive">{todayError}</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => void loadTodayAndTomorrow()}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry Prayer Times
          </Button>
        </div>
      ) : (
        todaySchedule &&
        nextPrayerInfo && (
          <section className="rounded-3xl border border-primary/25 bg-primary p-6 text-primary-foreground shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                  <Compass className="h-3.5 w-3.5 text-accent" />
                  {nextPrayerInfo.isTomorrow
                    ? t.prayer.nextTomorrow
                    : t.prayer.nextUpcoming}
                </div>
                <h2 className="font-heading mt-3 text-3xl font-semibold sm:text-4xl">
                  {localizePrayerName(nextPrayerInfo.nextPrayer, lang)} •{" "}
                  {formatPrayerClock(
                    nextPrayerInfo.nextPrayerTime,
                    settings.clock_format
                  )}
                </h2>
                <p className="mt-2 text-xs text-primary-foreground/80">
                  {t.prayer.method}: {selectedMethodName} •{" "}
                  {settings.asr_madhhab === 1 ? "Hanafi" : "Shafi'i"} Asr •{" "}
                  {settings.timezone}
                </p>
              </div>

              <div className="w-full rounded-2xl bg-black/20 px-5 py-4 text-center backdrop-blur-xs md:w-auto md:px-6">
                <p className="text-[11px] tracking-wider uppercase text-primary-foreground/75">
                  {t.prayer.timeRemaining}
                </p>
                <p className="mt-1 font-mono text-3xl font-semibold tracking-wider sm:text-4xl">
                  {nextPrayerInfo.countdownFormatted}
                </p>
              </div>
            </div>
          </section>
        )
      )}

      {activeTab === "today" && todaySchedule && nextPrayerInfo && (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRAYER_ORDER.map((prayer: PrayerName) => {
            const status = nextPrayerInfo.statuses[prayer];
            const isSunrise = prayer === "Sunrise";
            const isNext = status === "next";
            return (
              <div
                key={prayer}
                className={cn(
                  "rounded-2xl border p-5 transition-all",
                  isNext
                    ? "border-primary bg-secondary/45 shadow-sm"
                    : "border-border bg-card"
                )}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {localizePrayerName(
                        isSunrise ? "Sunrise (Shuruq)" : prayer,
                        lang
                      )}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {isSunrise
                        ? t.prayer.endFajrWindow
                        : t.prayer.obligatoryPrayer}
                    </p>
                  </div>
                  <Badge
                    variant={
                      isNext
                        ? "primary"
                        : status === "passed"
                        ? "outline"
                        : "gold"
                    }
                  >
                    {isNext
                      ? t.prayer.next
                      : status === "passed"
                      ? t.prayer.passed
                      : t.prayer.upcoming}
                  </Badge>
                </div>

                <p className="mt-4 font-mono text-2xl font-semibold text-foreground">
                  {formatPrayerClock(
                    todaySchedule.timings[prayer],
                    settings.clock_format
                  )}
                </p>
              </div>
            );
          })}
        </section>
      )}

      {activeTab === "qibla" && (
        <QiblaCompass
          latitude={settings.latitude}
          longitude={settings.longitude}
          city={settings.city}
          country={settings.country}
          onDetectLocation={handleDetectLocation}
          detectingLocation={detectingLoc}
        />
      )}

      {activeTab === "calendar" && (
        <section className="rounded-2xl border border-border bg-card p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              {t.prayer.monthlyTimetable} — {monthLabel}
            </h2>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                aria-label="Previous month"
                onClick={() => {
                  if (calMonth === 1) {
                    setCalMonth(12);
                    setCalYear((y) => y - 1);
                  } else {
                    setCalMonth((m) => m - 1);
                  }
                }}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                aria-label="Next month"
                onClick={() => {
                  if (calMonth === 12) {
                    setCalMonth(1);
                    setCalYear((y) => y + 1);
                  } else {
                    setCalMonth((m) => m + 1);
                  }
                }}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {loadingCal ? (
            <Skeleton className="h-80 w-full" />
          ) : calError ? (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
              {calError}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase text-muted-foreground">
                    <th className="py-3 pr-4">{t.prayer.dateCol}</th>
                    <th className="py-3 pr-4">{t.prayer.hijriCol}</th>
                    <th className="py-3 pr-4">
                      {localizePrayerName("Fajr", lang)}
                    </th>
                    <th className="py-3 pr-4">
                      {localizePrayerName("Sunrise", lang)}
                    </th>
                    <th className="py-3 pr-4">
                      {localizePrayerName("Dhuhr", lang)}
                    </th>
                    <th className="py-3 pr-4">
                      {localizePrayerName("Asr", lang)}
                    </th>
                    <th className="py-3 pr-4">
                      {localizePrayerName("Maghrib", lang)}
                    </th>
                    <th className="py-3">{localizePrayerName("Isha", lang)}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {monthlyDays.map((day) => {
                    const isToday =
                      todaySchedule?.gregorianDate === day.gregorianDate;
                    return (
                      <tr
                        key={day.gregorianDate}
                        className={cn(
                          isToday ? "bg-secondary/45 font-medium" : ""
                        )}
                      >
                        <td className="py-2.5 pr-4 whitespace-nowrap">
                          {day.dateReadable}
                        </td>
                        <td className="py-2.5 pr-4 text-xs text-muted-foreground whitespace-nowrap">
                          {day.hijriDate}
                        </td>
                        {PRAYER_ORDER.map((p) => (
                          <td key={p} className="py-2.5 pr-4 font-mono text-xs">
                            {formatPrayerClock(
                              day.timings[p],
                              settings.clock_format
                            )}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {activeTab === "settings" && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Location Settings */}
          <section className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-semibold">
                {t.prayer.locationHeader}
              </h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleDetectLocation}
                disabled={detectingLoc}
              >
                <LocateFixed className="h-4 w-4 text-primary" />
                {detectingLoc ? t.prayer.detecting : t.prayer.useMyLocation}
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="prayer-country">{t.prayer.country}</Label>
                <Select
                  id="prayer-country"
                  value={
                    countries.includes(settings.country)
                      ? settings.country
                      : "Bangladesh"
                  }
                  onChange={(e) => handleCountryChange(e.target.value)}
                >
                  {countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prayer-city">{t.prayer.city}</Label>
                <Select
                  id="prayer-city"
                  value={
                    citiesForCountry.some((c) => c.city === settings.city)
                      ? settings.city
                      : citiesForCountry[0]?.city ?? ""
                  }
                  onChange={(e) => handleCityChange(e.target.value)}
                >
                  {citiesForCountry.map((c) => (
                    <option key={c.city} value={c.city}>
                      {c.city}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="prayer-lat">{t.prayer.latitude}</Label>
                <Input
                  id="prayer-lat"
                  type="number"
                  step="0.0001"
                  value={settings.latitude}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      latitude: Number(e.target.value),
                    }))
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prayer-lng">{t.prayer.longitude}</Label>
                <Input
                  id="prayer-lng"
                  type="number"
                  step="0.0001"
                  value={settings.longitude}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      longitude: Number(e.target.value),
                    }))
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prayer-tz">{t.prayer.timezone}</Label>
                <Input
                  id="prayer-tz"
                  value={settings.timezone}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, timezone: e.target.value }))
                  }
                />
              </div>
            </div>
          </section>

          {/* Calculation & Clock Settings */}
          <section className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
            <h2 className="font-heading text-lg font-semibold">
              {t.prayer.calcFormatHeader}
            </h2>

            <div className="space-y-1.5">
              <Label htmlFor="calc-method">{t.prayer.calcMethod}</Label>
              <Select
                id="calc-method"
                value={settings.calculation_method}
                onChange={(e) =>
                  setSettings((s) => ({
                    ...s,
                    calculation_method: Number(e.target.value),
                  }))
                }
              >
                {CALCULATION_METHODS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </Select>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="asr-madhhab">{t.prayer.asrMadhhab}</Label>
                <Select
                  id="asr-madhhab"
                  value={settings.asr_madhhab}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      asr_madhhab: Number(e.target.value) as 0 | 1,
                    }))
                  }
                >
                  <option value={0}>Shafi&apos;i / Standard</option>
                  <option value={1}>Hanafi</option>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="high-lat">{t.prayer.highLat}</Label>
                <Select
                  id="high-lat"
                  value={settings.high_latitude_method}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      high_latitude_method: Number(e.target.value) as
                        | 0
                        | 1
                        | 2
                        | 3,
                    }))
                  }
                >
                  {HIGH_LATITUDE_METHODS.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="clock-format">{t.prayer.clockFormat}</Label>
                <Select
                  id="clock-format"
                  value={settings.clock_format}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      clock_format: e.target.value as "12h" | "24h",
                    }))
                  }
                >
                  <option value="12h">12-Hour</option>
                  <option value="24h">24-Hour</option>
                </Select>
              </div>
            </div>

            <div>
              <Label className="mb-2 block">{t.prayer.manualAdj}</Label>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {PRAYER_ORDER.map((prayer) => (
                  <div key={prayer} className="space-y-1">
                    <span className="text-[11px] text-muted-foreground">
                      {localizePrayerName(prayer, lang)}
                    </span>
                    <Input
                      type="number"
                      min={-60}
                      max={60}
                      value={settings.adjustments[prayer]}
                      onChange={(e) =>
                        setSettings((s) => ({
                          ...s,
                          adjustments: {
                            ...s.adjustments,
                            [prayer]: Number(e.target.value) || 0,
                          },
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Prayer Notifications */}
          <section className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-accent" />
                <div>
                  <h2 className="font-heading text-lg font-semibold">
                    {t.prayer.prayerReminders}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {t.prayer.prayerRemindersSub}
                  </p>
                </div>
              </div>
              <Switch
                checked={settings.notifications_enabled}
                onCheckedChange={handleToggleAllNotifications}
                aria-label="Enable prayer reminders"
              />
            </div>

            {settings.notifications_enabled && (
              <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
                <div className="flex flex-wrap gap-2">
                  {OBLIGATORY_PRAYERS.map((prayer: ObligatoryPrayerName) => {
                    const enabled = settings.prayer_notifications[prayer];
                    return (
                      <Button
                        key={prayer}
                        type="button"
                        size="sm"
                        variant={enabled ? "secondary" : "outline"}
                        onClick={() =>
                          setSettings((s) => ({
                            ...s,
                            prayer_notifications: {
                              ...s.prayer_notifications,
                              [prayer]: !enabled,
                            },
                          }))
                        }
                      >
                        {localizePrayerName(prayer, lang)}
                      </Button>
                    );
                  })}
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <Label htmlFor="lead-mins">
                    {t.prayer.leadTime}
                  </Label>
                  <Select
                    id="lead-mins"
                    className="w-full sm:w-36"
                    value={settings.notification_lead_minutes}
                    onChange={(e) =>
                      setSettings((s) => ({
                        ...s,
                        notification_lead_minutes: Number(e.target.value),
                      }))
                    }
                  >
                    {[0, 5, 10, 15, 30].map((m) => (
                      <option key={m} value={m}>
                        {m === 0 ? "At prayer time" : `${m} min before`}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <Button
                type="button"
                onClick={() => void persistPrayerSettings(settings)}
                disabled={savingSettings}
              >
                {savingSettings ? t.prayer.saving : t.prayer.saveAllPrefs}
              </Button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
