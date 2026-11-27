"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Clock,
  FolderHeart,
  Heart,
  MapPin,
  Moon,
  Plus,
  Search,
  Sparkles,
  Sun,
  Sunrise,
} from "lucide-react";
import {
  calculateNextPrayer,
  fetchDailyPrayerSchedule,
  formatPrayerClock,
  getZonedClockParts,
  PRAYER_ORDER,
  type PrayerScheduleDay,
} from "@/lib/prayer/aladhan";
import { DEFAULT_PRAYER_SETTINGS } from "@/constants/defaults";
import {
  localizeCategoryName,
  localizeDuaTitle,
  localizePrayerName,
} from "@/constants/i18n";
import { duaMatchesQuery } from "@/lib/utils/dua-helpers";
import type {
  Category,
  Dua,
  PrayerSettings,
  ReadingHistoryItem,
  UserSettings,
} from "@/types/database";
import { useTheme } from "@/components/providers/theme-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CategoryIcon } from "@/components/ui/category-icon";
import { Input } from "@/components/ui/form-controls";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";

interface DashboardClientProps {
  displayName: string;
  userEmail: string;
  duas: Dua[];
  categories: Category[];
  categoryCounts: Record<string, number>;
  lastRead: ReadingHistoryItem | null;
  todayTasbihCount: number;
  userSettings: UserSettings | null;
  prayerSettings: PrayerSettings | null;
}

export function DashboardClient({
  displayName,
  userEmail,
  duas,
  categories,
  categoryCounts,
  lastRead,
  todayTasbihCount,
  userSettings,
  prayerSettings,
}: DashboardClientProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { lang, t } = useLanguage();

  const [query, setQuery] = React.useState("");
  const [searchFocused, setSearchFocused] = React.useState(false);

  const [now, setNow] = React.useState<Date>(() => new Date());
  const [todaySchedule, setTodaySchedule] =
    React.useState<PrayerScheduleDay | null>(null);
  const [tomorrowSchedule, setTomorrowSchedule] =
    React.useState<PrayerScheduleDay | null>(null);
  const [prayerLoading, setPrayerLoading] = React.useState(true);
  const [prayerError, setPrayerError] = React.useState(false);

  const effectivePrayer = prayerSettings ?? {
    ...DEFAULT_PRAYER_SETTINGS,
    id: "",
    user_id: "",
    created_at: "",
    updated_at: "",
  };

  React.useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateKey = React.useMemo(
    () => getZonedClockParts(now, effectivePrayer.timezone).dateKey,
    [now, effectivePrayer.timezone]
  );

  React.useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setPrayerLoading(true);
      setPrayerError(false);
      try {
        const todayDate = new Date();
        const tDay = await fetchDailyPrayerSchedule({
          date: todayDate,
          latitude: effectivePrayer.latitude,
          longitude: effectivePrayer.longitude,
          timezone: effectivePrayer.timezone,
          method: effectivePrayer.calculation_method,
          school: effectivePrayer.asr_madhhab,
          highLat: effectivePrayer.high_latitude_method,
          adjustments: effectivePrayer.adjustments,
        });
        if (!cancelled) {
          setTodaySchedule(tDay);
          setPrayerLoading(false);
        }

        // Prefetch tomorrow's Fajr non-blockingly in the background
        const tomorrowDate = new Date(todayDate.getTime() + 86400 * 1000);
        const tmDay = await fetchDailyPrayerSchedule({
          date: tomorrowDate,
          latitude: effectivePrayer.latitude,
          longitude: effectivePrayer.longitude,
          timezone: effectivePrayer.timezone,
          method: effectivePrayer.calculation_method,
          school: effectivePrayer.asr_madhhab,
          highLat: effectivePrayer.high_latitude_method,
          adjustments: effectivePrayer.adjustments,
        });
        if (!cancelled) {
          setTomorrowSchedule(tmDay);
        }
      } catch {
        if (!cancelled) {
          setPrayerError(true);
          setPrayerLoading(false);
        }
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [
    dateKey,
    effectivePrayer.latitude,
    effectivePrayer.longitude,
    effectivePrayer.timezone,
    effectivePrayer.calculation_method,
    effectivePrayer.asr_madhhab,
    effectivePrayer.high_latitude_method,
    effectivePrayer.adjustments,
  ]);

  const nextPrayerInfo = React.useMemo(() => {
    if (!todaySchedule) return null;
    return calculateNextPrayer(
      todaySchedule.timings,
      now,
      effectivePrayer.timezone,
      tomorrowSchedule?.timings.Fajr
    );
  }, [todaySchedule, tomorrowSchedule, now, effectivePrayer.timezone]);

  const searchMatches = React.useMemo(() => {
    if (!query.trim()) return [];
    return duas.filter((d) => duaMatchesQuery(d, query)).slice(0, 6);
  }, [duas, query]);

  const favorites = React.useMemo(
    () => duas.filter((d) => d.is_favorite).slice(0, 4),
    [duas]
  );

  const recentDuas = React.useMemo(() => duas.slice(0, 4), [duas]);

  const totalFavorites = React.useMemo(
    () => duas.filter((d) => d.is_favorite).length,
    [duas]
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/duas?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <section className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-arabic text-xl text-primary">
              السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ
            </p>
            <h1 className="font-heading mt-1 text-3xl font-semibold text-foreground sm:text-4xl">
              {t.dashboard.assalamuAlaikum}, {displayName}
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {t.dashboard.keepClose}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <LanguageToggle />

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Toggle light or dark mode"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4 text-accent" />
              ) : (
                <Moon className="h-4 w-4 text-primary" />
              )}
            </Button>

            <Link
              href="/settings"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card-soft px-3 py-2 text-xs font-medium text-foreground hover:bg-muted"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                {displayName.charAt(0).toUpperCase()}
              </span>
              <span className="hidden sm:inline max-w-[140px] truncate">
                {userEmail}
              </span>
            </Link>

            <Link href="/duas">
              <Button size="sm">
                <Plus className="h-4 w-4" />
                {t.nav.myDuas}
              </Button>
            </Link>
          </div>
        </div>

        {/* Global Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative mt-6">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Search across your duas"
            placeholder={t.dashboard.searchPlaceholder}
            className="h-11 rounded-2xl bg-card-soft pl-11 pr-24"
            value={query}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button
            type="submit"
            size="sm"
            className="absolute top-1/2 right-1.5 -translate-y-1/2"
          >
            {t.dashboard.searchBtn}
          </Button>

          {searchFocused && searchMatches.length > 0 && (
            <div className="absolute z-30 mt-2 w-full rounded-2xl border border-border bg-card p-2 shadow-xl">
              {searchMatches.map((item) => (
                <Link
                  key={item.id}
                  href={`/dua/${item.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 hover:bg-muted"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {localizeDuaTitle(item.title, lang)}
                    </p>
                    <p className="font-bengali text-xs text-muted-foreground line-clamp-1">
                      {item.bangla_pronunciation}
                    </p>
                  </div>
                  <span
                    dir="rtl"
                    className="font-arabic max-w-[40%] truncate text-base text-primary shrink-0"
                  >
                    {item.arabic_text}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </form>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        <Link
          href="/duas"
          className="rounded-2xl border border-border bg-card p-5 shadow-xs transition-all hover:border-primary/40"
        >
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">
              {t.dashboard.totalDuas}
            </span>
            <BookOpen className="h-4 w-4 text-primary" />
          </div>
          <p className="font-heading mt-2 text-3xl font-semibold text-foreground">
            {duas.length}
          </p>
        </Link>

        <Link
          href="/favorites"
          className="rounded-2xl border border-border bg-card p-5 shadow-xs transition-all hover:border-primary/40"
        >
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">
              {t.dashboard.favorites}
            </span>
            <Heart className="h-4 w-4 text-accent" />
          </div>
          <p className="font-heading mt-2 text-3xl font-semibold text-foreground">
            {totalFavorites}
          </p>
        </Link>

        <Link
          href="/categories"
          className="rounded-2xl border border-border bg-card p-5 shadow-xs transition-all hover:border-primary/40"
        >
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">
              {t.dashboard.categories}
            </span>
            <FolderHeart className="h-4 w-4 text-primary" />
          </div>
          <p className="font-heading mt-2 text-3xl font-semibold text-foreground">
            {categories.length}
          </p>
        </Link>

        <Link
          href="/tasbih"
          className="rounded-2xl border border-border bg-card p-5 shadow-xs transition-all hover:border-primary/40"
        >
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">
              {t.dashboard.todaysTasbih}
            </span>
            <Sparkles className="h-4 w-4 text-accent" />
          </div>
          <p className="font-heading mt-2 text-3xl font-semibold text-primary">
            {todayTasbihCount}
          </p>
        </Link>

        <Link
          href="/settings"
          className="col-span-2 rounded-2xl border border-border bg-card p-5 shadow-xs transition-all hover:border-primary/40 lg:col-span-1"
        >
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">
              {t.dashboard.nextReminder}
            </span>
            <Bell className="h-4 w-4 text-accent" />
          </div>
          <p className="font-heading mt-2 text-xl font-semibold text-foreground">
            {userSettings?.reminder_enabled
              ? userSettings.reminder_time
              : t.dashboard.paused}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            {userSettings?.reminder_enabled
              ? userSettings.timezone
              : t.dashboard.tapToConfigure}
          </p>
        </Link>
      </section>

      {/* Prayer Times + Continue Reading */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 overflow-hidden lg:col-span-7 rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span>
                  {effectivePrayer.city}, {effectivePrayer.country}
                </span>
              </div>
              <h2 className="font-heading mt-1 text-xl font-semibold text-foreground">
                {t.dashboard.todaysPrayerSchedule}
              </h2>
            </div>

            <Link
              href="/prayer-times"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              {t.dashboard.fullSchedule} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {prayerLoading && !todaySchedule ? (
            <Skeleton className="mt-4 h-40 w-full" />
          ) : prayerError || !todaySchedule || !nextPrayerInfo ? (
            <div className="mt-4 rounded-xl border border-border bg-card-soft p-4 text-sm text-muted-foreground">
              Unable to load live prayer times right now.{" "}
              <Link href="/prayer-times" className="text-primary underline">
                {t.nav.prayerTimes}
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-primary px-5 py-4 text-primary-foreground">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-primary-foreground/80">
                    {nextPrayerInfo.isTomorrow
                      ? t.dashboard.nextPrayerTomorrow
                      : t.dashboard.nextUpcomingPrayer}
                  </p>
                  <p className="font-heading text-2xl font-semibold">
                    {localizePrayerName(nextPrayerInfo.nextPrayer, lang)} •{" "}
                    {formatPrayerClock(
                      nextPrayerInfo.nextPrayerTime,
                      effectivePrayer.clock_format
                    )}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-wider text-primary-foreground/80">
                    {t.dashboard.countdown}
                  </p>
                  <p className="font-mono text-2xl font-semibold">
                    {nextPrayerInfo.countdownFormatted}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6">
                {PRAYER_ORDER.map((prayer) => {
                  const isNext = nextPrayerInfo.statuses[prayer] === "next";
                  return (
                    <div
                      key={prayer}
                      className={cn(
                        "rounded-xl border px-3 py-2.5 text-center",
                        isNext
                          ? "border-primary bg-secondary/50"
                          : "border-border bg-card-soft"
                      )}
                    >
                      <p className="text-[11px] font-medium text-muted-foreground">
                        {localizePrayerName(prayer, lang)}
                      </p>
                      <p className="mt-1 font-mono text-xs font-semibold text-foreground">
                        {formatPrayerClock(
                          todaySchedule.timings[prayer],
                          effectivePrayer.clock_format
                        )}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="min-w-0 lg:col-span-5 flex flex-col gap-4">
          <div className="min-w-0 overflow-hidden flex-1 rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.dashboard.continueReading}
                </span>
                <Clock className="h-4 w-4 text-accent" />
              </div>

              {lastRead?.dua ? (
                <div className="mt-3">
                  {lastRead.dua.category && (
                    <Badge>
                      {localizeCategoryName(lastRead.dua.category.name, lang)}
                    </Badge>
                  )}
                  <h3 className="font-heading mt-2 text-xl font-semibold text-foreground">
                    {localizeDuaTitle(lastRead.dua.title, lang)}
                  </h3>
                  <p
                    dir="rtl"
                    className="font-arabic mt-2 line-clamp-2 text-right text-xl leading-[2] text-foreground/90"
                  >
                    {lastRead.dua.arabic_text}
                  </p>
                </div>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">
                  {t.dashboard.continueReadingEmpty}
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {lastRead?.dua ? (
                <Link href={`/dua/${lastRead.dua.id}`}>
                  <Button size="sm">
                    {t.dashboard.continueReading}{" "}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              ) : (
                <Link href="/duas">
                  <Button size="sm">{t.dashboard.openMyDuas}</Button>
                </Link>
              )}
              <Link href="/tasbih">
                <Button size="sm" variant="secondary">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t.dashboard.openTasbih} ({todayTasbihCount})
                </Button>
              </Link>
              <Link href="/adhkar">
                <Button size="sm" variant="outline">
                  <Sunrise className="h-3.5 w-3.5 text-accent" />
                  {t.nav.adhkar}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            {t.dashboard.categories}
          </h2>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            {t.dashboard.manageCategories}{" "}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {categories.slice(0, 10).map((cat) => (
            <Link
              key={cat.id}
              href={`/duas?category=${cat.id}`}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-xs transition-all hover:border-primary/40 hover:bg-card-soft"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                <CategoryIcon name={cat.icon} className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {localizeCategoryName(cat.name, lang)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {categoryCounts[cat.id] ?? 0} {t.dashboard.duasCount}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recently Added & My Favorites */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              {t.dashboard.recentlyAddedDuas}
            </h2>
            <Link
              href="/duas"
              className="shrink-0 text-xs font-semibold text-primary hover:underline"
            >
              {t.dashboard.viewAll}
            </Link>
          </div>
          {recentDuas.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              {t.dashboard.noDuasSavedYet}
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {recentDuas.map((dua) => (
                <Link
                  key={dua.id}
                  href={`/dua/${dua.id}`}
                  className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-border/80 bg-card-soft px-3.5 py-3 transition-colors hover:border-primary/40 sm:px-4"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {localizeDuaTitle(dua.title, lang)}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {localizeCategoryName(
                        dua.category?.name ?? "Personal Duas",
                        lang
                      )}
                    </p>
                  </div>
                  <span
                    dir="rtl"
                    className="font-arabic min-w-0 max-w-[42%] truncate text-base text-primary shrink-0"
                  >
                    {dua.arabic_text}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              {t.dashboard.myFavorites}
            </h2>
            <Link
              href="/favorites"
              className="shrink-0 text-xs font-semibold text-primary hover:underline"
            >
              {t.dashboard.viewAll}
            </Link>
          </div>
          {favorites.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              {t.dashboard.noFavoritesYet}
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {favorites.map((dua) => (
                <Link
                  key={dua.id}
                  href={`/dua/${dua.id}`}
                  className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-border/80 bg-card-soft px-3.5 py-3 transition-colors hover:border-primary/40 sm:px-4"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {localizeDuaTitle(dua.title, lang)}
                    </p>
                    <p className="font-bengali truncate text-xs text-muted-foreground">
                      {dua.bangla_pronunciation}
                    </p>
                  </div>
                  <Heart className="h-4 w-4 shrink-0 fill-accent text-accent" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
