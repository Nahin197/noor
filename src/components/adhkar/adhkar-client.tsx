"use client";

import * as React from "react";
import {
  Check,
  CheckCheck,
  Flame,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  Sunrise,
  Trophy,
} from "lucide-react";
import {
  getAdhkarItemsByRoutine,
  getDefaultAdhkarRoutineByHour,
} from "@/constants/adhkar";
import { computeAdhkarStats, computeRoutineProgress } from "@/lib/adhkar/streaks";
import { getZonedClockParts } from "@/lib/prayer/aladhan";
import { useLanguage } from "@/components/providers/language-provider";
import {
  enqueueAdhkarAction,
  flushAdhkarQueue,
} from "@/lib/offline/storage";
import type { AdhkarProgressRecord, AdhkarRoutine } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { ArabicAudioPlayer } from "@/components/audio/arabic-audio-player";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils/cn";

interface AdhkarClientProps {
  userId?: string;
  initialHistory: AdhkarProgressRecord[];
  initialDateKey: string;
  timezone: string;
}

export function AdhkarClient({
  userId,
  initialHistory,
  initialDateKey,
  timezone,
}: AdhkarClientProps) {
  const { lang, t } = useLanguage();
  const { toast } = useToast();

  const [history, setHistory] =
    React.useState<AdhkarProgressRecord[]>(initialHistory);
  const [dateKey] = React.useState(initialDateKey);

  const [activeRoutine, setActiveRoutine] = React.useState<AdhkarRoutine>(() => {
    const { secondsSinceMidnight } = getZonedClockParts(new Date(), timezone);
    return getDefaultAdhkarRoutineByHour(Math.floor(secondsSinceMidnight / 3600));
  });

  const [busyKey, setBusyKey] = React.useState<string | null>(null);
  const [resetDialogOpen, setResetDialogOpen] = React.useState(false);

  React.useEffect(() => {
    if (!userId) return;
    const syncPending = () => {
      if (navigator.onLine) {
        void flushAdhkarQueue(userId);
      }
    };
    syncPending();
    window.addEventListener("online", syncPending);
    return () => window.removeEventListener("online", syncPending);
  }, [userId]);

  const todayRows = React.useMemo(
    () => history.filter((row) => row.date_key === dateKey),
    [history, dateKey]
  );

  const stats = React.useMemo(
    () => computeAdhkarStats(history, dateKey),
    [history, dateKey]
  );

  const routineSummaries = React.useMemo(
    () => ({
      morning: computeRoutineProgress("morning", todayRows),
      evening: computeRoutineProgress("evening", todayRows),
      after_salah: computeRoutineProgress("after_salah", todayRows),
    }),
    [todayRows]
  );

  const activeItems = React.useMemo(
    () => getAdhkarItemsByRoutine(activeRoutine),
    [activeRoutine]
  );

  const activeSummary = routineSummaries[activeRoutine];

  const applyProgressUpdate = async (
    itemKey: string,
    targetCount: number,
    action: "increment" | "decrement" | "complete" | "reset"
  ) => {
    const existing = todayRows.find((r) => r.item_key === itemKey);
    const prevCount = existing?.current_count ?? 0;
    let nextCount = prevCount;
    if (action === "increment") nextCount = Math.min(targetCount, prevCount + 1);
    if (action === "decrement") nextCount = Math.max(0, prevCount - 1);
    if (action === "complete") nextCount = targetCount;
    if (action === "reset") nextCount = 0;

    if (
      action === "increment" &&
      typeof navigator !== "undefined" &&
      "vibrate" in navigator
    ) {
      navigator.vibrate(nextCount >= targetCount ? [20, 40, 20] : 12);
    }

    const nowIso = new Date().toISOString();
    const optimisticRecord: AdhkarProgressRecord = {
      id: existing?.id ?? `temp-${itemKey}`,
      user_id: existing?.user_id ?? "",
      date_key: dateKey,
      routine: activeRoutine,
      item_key: itemKey,
      current_count: nextCount,
      target_count: targetCount,
      completed_at: nextCount >= targetCount ? existing?.completed_at ?? nowIso : null,
      updated_at: nowIso,
    };

    const prevHistory = history;
    setHistory((prev) => {
      const idx = prev.findIndex(
        (r) => r.date_key === dateKey && r.item_key === itemKey
      );
      if (idx === -1) return [optimisticRecord, ...prev];
      const next = [...prev];
      next[idx] = optimisticRecord;
      return next;
    });

    setBusyKey(itemKey);
    try {
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        throw new Error("Offline");
      }
      const res = await fetch("/api/adhkar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date_key: dateKey,
          routine: activeRoutine,
          item_key: itemKey,
          action,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not update Adhkar");

      if (json.record) {
        setHistory((prev) => {
          const idx = prev.findIndex(
            (r) => r.date_key === dateKey && r.item_key === itemKey
          );
          if (idx === -1) return [json.record, ...prev];
          const next = [...prev];
          next[idx] = json.record;
          return next;
        });
      }
    } catch {
      if (userId) {
        enqueueAdhkarAction(userId, {
          date_key: dateKey,
          routine: activeRoutine,
          item_key: itemKey,
          action,
        });
      } else {
        setHistory(prevHistory);
        toast({
          title: "Could not save Adhkar progress",
          variant: "error",
        });
      }
    } finally {
      setBusyKey(null);
    }
  };

  const handleResetRoutine = async () => {
    setResetDialogOpen(false);
    const prevHistory = history;
    setHistory((prev) =>
      prev.filter((r) => !(r.date_key === dateKey && r.routine === activeRoutine))
    );

    try {
      const res = await fetch("/api/adhkar", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date_key: dateKey,
          routine: activeRoutine,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      toast({
        title: t.adhkar.routineReset,
        variant: "success",
      });
    } catch {
      setHistory(prevHistory);
      toast({
        title: "Could not reset routine",
        variant: "error",
      });
    }
  };

  const routineTabs: {
    id: AdhkarRoutine;
    label: string;
    icon: typeof Sunrise;
  }[] = [
    { id: "morning", label: t.adhkar.morning, icon: Sunrise },
    { id: "evening", label: t.adhkar.evening, icon: Moon },
    { id: "after_salah", label: t.adhkar.afterSalah, icon: Sparkles },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Streak Summary */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-foreground">
            {t.adhkar.title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.adhkar.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-2xl border border-accent/40 bg-accent/10 px-4 py-2.5">
            <Flame className="h-5 w-5 text-accent" />
            <div>
              <p className="text-[11px] font-medium text-muted-foreground uppercase">
                {t.adhkar.currentStreak}
              </p>
              <p className="font-heading text-lg font-bold text-foreground">
                {stats.currentStreak} {t.adhkar.days}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-2.5">
            <Trophy className="h-5 w-5 text-primary" />
            <div>
              <p className="text-[11px] font-medium text-muted-foreground uppercase">
                {t.adhkar.bestStreak}
              </p>
              <p className="font-heading text-lg font-bold text-foreground">
                {stats.bestStreak} {t.adhkar.days}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Routine Selector Cards */}
      <div className="grid gap-3 sm:grid-cols-3">
        {routineTabs.map((tab) => {
          const Icon = tab.icon;
          const summary = routineSummaries[tab.id];
          const isActive = activeRoutine === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveRoutine(tab.id)}
              className={cn(
                "rounded-2xl border p-4 text-left transition-all",
                isActive
                  ? "border-primary bg-primary/8 shadow-xs"
                  : "border-border bg-card hover:border-primary/35"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-xl",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-heading text-base font-semibold text-foreground">
                    {tab.label}
                  </span>
                </div>
                {summary.isComplete && (
                  <Badge className="bg-primary text-primary-foreground">
                    <Check className="mr-1 h-3 w-3" />
                    {t.adhkar.doneBadge}
                  </Badge>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  {summary.completedItems} / {summary.totalItems}{" "}
                  {t.adhkar.itemsLabel}
                </span>
                <span className="font-semibold text-foreground">
                  {summary.percent}%
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${summary.percent}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Routine Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-4">
        <div className="flex items-center gap-3">
          {activeRoutine === "morning" ? (
            <Sun className="h-5 w-5 text-accent" />
          ) : activeRoutine === "evening" ? (
            <Moon className="h-5 w-5 text-primary" />
          ) : (
            <Sparkles className="h-5 w-5 text-primary" />
          )}
          <div>
            <p className="text-sm font-semibold text-foreground">
              {activeSummary.isComplete
                ? t.adhkar.routineCompleteTitle
                : t.adhkar.tapCardHint}
            </p>
            <p className="text-xs text-muted-foreground">
              {activeSummary.completedReps} / {activeSummary.totalReps}{" "}
              {t.adhkar.totalRecitations}
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setResetDialogOpen(true)}
          disabled={activeSummary.completedReps === 0}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t.adhkar.resetRoutine}
        </Button>
      </div>

      {/* Adhkar Checklist Items */}
      <div className="space-y-4">
        {activeItems.map((item) => {
          const row = todayRows.find((r) => r.item_key === item.key);
          const count = Math.min(row?.current_count ?? 0, item.targetCount);
          const isComplete = count >= item.targetCount;
          const pct = Math.min(100, Math.round((count / item.targetCount) * 100));

          return (
            <article
              key={item.key}
              className={cn(
                "rounded-2xl border p-5 transition-all sm:p-6",
                isComplete
                  ? "border-primary/40 bg-primary/5"
                  : "border-border bg-card shadow-xs"
              )}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-heading text-lg font-semibold text-foreground">
                      {lang === "bn" ? item.titleBn : item.titleEn}
                    </h2>
                    <Badge variant={isComplete ? "default" : "gold"}>
                      {count} / {item.targetCount}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {item.sourceReference}
                    </span>
                    <ArabicAudioPlayer
                      arabicText={item.arabicText}
                      sourceReference={item.sourceReference}
                      itemKey={item.key}
                      variant="compact"
                    />
                  </div>

                  <p
                    dir="rtl"
                    className="font-arabic text-right text-2xl leading-[2.1] text-foreground"
                  >
                    {item.arabicText}
                  </p>

                  <p className="font-bengali text-sm text-foreground/90">
                    {item.banglaPronunciation}
                  </p>

                  <p className="font-bengali text-xs leading-relaxed text-muted-foreground">
                    {lang === "bn"
                      ? item.banglaMeaning
                      : item.englishTranslation}
                  </p>
                </div>

                {/* Interactive Counter Control */}
                <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                  <button
                    type="button"
                    onClick={() =>
                      void applyProgressUpdate(
                        item.key,
                        item.targetCount,
                        "increment"
                      )
                    }
                    disabled={isComplete}
                    aria-label={`Count ${item.titleEn}`}
                    className={cn(
                      "flex h-16 min-w-28 flex-col items-center justify-center rounded-2xl border-2 px-4 font-semibold transition-all active:scale-95",
                      isComplete
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-primary/35 bg-card-soft text-primary hover:border-primary hover:bg-primary/10"
                    )}
                  >
                    {isComplete ? (
                      <>
                        <Check className="h-5 w-5" />
                        <span className="text-xs">{t.adhkar.doneBadge}</span>
                      </>
                    ) : (
                      <>
                        <span className="font-mono text-xl leading-none">
                          +1
                        </span>
                        <span className="mt-1 text-[11px] opacity-80">
                          {item.targetCount - count} {t.adhkar.leftLabel}
                        </span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1.5">
                    {!isComplete && item.targetCount > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={busyKey === item.key}
                        onClick={() =>
                          void applyProgressUpdate(
                            item.key,
                            item.targetCount,
                            "complete"
                          )
                        }
                      >
                        <CheckCheck className="h-3.5 w-3.5" />
                        {t.adhkar.markDone}
                      </Button>
                    )}
                    {count > 0 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={busyKey === item.key}
                        onClick={() =>
                          void applyProgressUpdate(
                            item.key,
                            item.targetCount,
                            "reset"
                          )
                        }
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </article>
          );
        })}
      </div>

      <ConfirmDialog
        open={resetDialogOpen}
        onClose={() => setResetDialogOpen(false)}
        onConfirm={() => void handleResetRoutine()}
        title={t.adhkar.resetDialogTitle}
        description={t.adhkar.resetDialogDesc}
        confirmLabel={t.adhkar.resetRoutine}
      />
    </div>
  );
}
