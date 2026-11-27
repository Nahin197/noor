"use client";

import * as React from "react";
import {
  CheckCircle2,
  Edit3,
  History,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Undo2,
  Vibrate,
} from "lucide-react";
import { tasbihPresetSchema } from "@/lib/validations/noor";
import { useLanguage } from "@/components/providers/language-provider";
import { computeTasbihStats } from "@/lib/tasbih/stats";
import { formatDateTime } from "@/lib/utils/dua-helpers";
import {
  enqueueTasbihSession,
  flushTasbihQueue,
} from "@/lib/offline/storage";
import type { TasbihPreset, TasbihSession } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Dialog } from "@/components/ui/dialog";
import { Input, Label } from "@/components/ui/form-controls";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils/cn";

interface TasbihClientProps {
  userId: string;
  initialPresets: TasbihPreset[];
  initialSessions: TasbihSession[];
}

export function TasbihClient({
  userId,
  initialPresets,
  initialSessions,
}: TasbihClientProps) {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [presets, setPresets] = React.useState<TasbihPreset[]>(initialPresets);
  const [sessions, setSessions] =
    React.useState<TasbihSession[]>(initialSessions);

  const unfinishedFromDb = React.useMemo(
    () => initialSessions.find((s) => !s.is_completed) ?? null,
    [initialSessions]
  );

  const [activeSessionId, setActiveSessionId] = React.useState<string | null>(
    unfinishedFromDb?.id ?? null
  );
  const [selectedPresetId, setSelectedPresetId] = React.useState<string>(
    unfinishedFromDb?.preset_id ?? initialPresets[0]?.id ?? ""
  );
  const [dhikrTitle, setDhikrTitle] = React.useState(
    unfinishedFromDb?.dhikr_title ?? initialPresets[0]?.title ?? "SubhanAllah"
  );
  const [arabicText, setArabicText] = React.useState(
    unfinishedFromDb?.arabic_text ??
      initialPresets[0]?.arabic_text ??
      "سُبْحَانَ اللَّهِ"
  );
  const [targetCount, setTargetCount] = React.useState<number>(
    unfinishedFromDb?.target_count ?? initialPresets[0]?.target_count ?? 33
  );
  const [count, setCount] = React.useState<number>(
    unfinishedFromDb?.current_count ?? 0
  );
  const [vibrationEnabled, setVibrationEnabled] = React.useState(true);
  const [justCompleted, setJustCompleted] = React.useState(false);

  const [resetConfirmOpen, setResetConfirmOpen] = React.useState(false);
  const [targetModalOpen, setTargetModalOpen] = React.useState(false);
  const [customTargetInput, setCustomTargetInput] = React.useState("33");

  const [presetModalOpen, setPresetModalOpen] = React.useState(false);
  const [editingPreset, setEditingPreset] = React.useState<TasbihPreset | null>(
    null
  );
  const [presetTitle, setPresetTitle] = React.useState("");
  const [presetArabic, setPresetArabic] = React.useState("");
  const [presetPron, setPresetPron] = React.useState("");
  const [presetMeaning, setPresetMeaning] = React.useState("");
  const [presetTarget, setPresetTarget] = React.useState("33");
  const [savingPreset, setSavingPreset] = React.useState(false);

  const lastTapRef = React.useRef<number>(0);
  const syncTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeSessionRef = React.useRef<string | null>(activeSessionId);
  const lastCompletedIdRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    activeSessionRef.current = activeSessionId;
  }, [activeSessionId]);

  React.useEffect(() => {
    const syncPending = () => {
      if (navigator.onLine) {
        void flushTasbihQueue(userId);
      }
    };
    syncPending();
    window.addEventListener("online", syncPending);
    return () => window.removeEventListener("online", syncPending);
  }, [userId]);

  const selectedPreset = React.useMemo(
    () => presets.find((p) => p.id === selectedPresetId) ?? null,
    [presets, selectedPresetId]
  );

  // Restore local unfinished snapshot if newer or if DB had none
  React.useEffect(() => {
    if (unfinishedFromDb) return;
    const raf = window.requestAnimationFrame(() => {
      try {
        const savedDraft = window.localStorage.getItem(`noor:tasbih:${userId}`);
        if (savedDraft) {
          const parsed = JSON.parse(savedDraft) as {
            presetId?: string;
            dhikrTitle: string;
            arabicText: string;
            targetCount: number;
            count: number;
          };
          if (parsed.count > 0) {
            setSelectedPresetId(parsed.presetId ?? "");
            setDhikrTitle(parsed.dhikrTitle);
            setArabicText(parsed.arabicText);
            setTargetCount(parsed.targetCount);
            setCount(parsed.count);
          }
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [userId, unfinishedFromDb]);

  // Persist local draft immediately on count changes (clear draft once round completes)
  React.useEffect(() => {
    try {
      window.localStorage.setItem(
        `noor:tasbih:${userId}`,
        JSON.stringify({
          presetId: selectedPresetId,
          dhikrTitle,
          arabicText,
          targetCount,
          count: justCompleted ? 0 : count,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [
    userId,
    selectedPresetId,
    dhikrTitle,
    arabicText,
    targetCount,
    count,
    justCompleted,
  ]);

  const syncSessionToSupabase = React.useCallback(
    async (opts: {
      nextCount: number;
      nextTarget: number;
      title: string;
      arabic: string;
      presetId: string | null;
      completed: boolean;
    }) => {
      const nowIso = new Date().toISOString();

      const recordOfflineCompletion = () => {
        if (!opts.completed) return;
        enqueueTasbihSession(userId, {
          preset_id: opts.presetId,
          dhikr_title: opts.title,
          arabic_text: opts.arabic,
          target_count: opts.nextTarget,
          current_count: opts.nextCount,
          is_completed: true,
          completed_at: nowIso,
        });
        const offlineSession: TasbihSession = {
          id: `offline-${Date.now()}`,
          user_id: userId,
          preset_id: opts.presetId,
          dhikr_title: opts.title,
          arabic_text: opts.arabic,
          target_count: opts.nextTarget,
          current_count: opts.nextCount,
          is_completed: true,
          started_at: nowIso,
          completed_at: nowIso,
          updated_at: nowIso,
        };
        setSessions((prev) => [offlineSession, ...prev]);
        setActiveSessionId(null);
        activeSessionRef.current = null;
      };

      try {
        if (activeSessionRef.current) {
          const res = await fetch(
            `/api/tasbih/sessions/${activeSessionRef.current}`,
            {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                current_count: opts.nextCount,
                target_count: opts.nextTarget,
                dhikr_title: opts.title,
                arabic_text: opts.arabic,
                preset_id: opts.presetId,
                is_completed: opts.completed,
                completed_at: opts.completed ? nowIso : null,
              }),
            }
          );

          if (res.ok) {
            const json = await res.json();
            const data = json.session as TasbihSession;
            setSessions((prev) =>
              prev.map((s) => (s.id === data.id ? data : s))
            );
            if (opts.completed) {
              lastCompletedIdRef.current = data.id;
              setActiveSessionId(null);
              activeSessionRef.current = null;
            } else {
              lastCompletedIdRef.current = null;
            }
          } else {
            recordOfflineCompletion();
          }
        } else if (opts.nextCount > 0) {
          const res = await fetch("/api/tasbih/sessions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              preset_id: opts.presetId,
              dhikr_title: opts.title,
              arabic_text: opts.arabic,
              target_count: opts.nextTarget,
              current_count: opts.nextCount,
              is_completed: opts.completed,
              completed_at: opts.completed ? nowIso : null,
            }),
          });

          if (res.ok) {
            const json = await res.json();
            const data = json.session as TasbihSession;
            setSessions((prev) => [data, ...prev]);
            if (opts.completed) {
              lastCompletedIdRef.current = data.id;
            } else {
              lastCompletedIdRef.current = null;
              setActiveSessionId(data.id);
              activeSessionRef.current = data.id;
            }
          } else {
            recordOfflineCompletion();
          }
        }
      } catch {
        recordOfflineCompletion();
      }
    },
    [userId]
  );

  const scheduleSync = React.useCallback(
    (
      nextCount: number,
      nextTarget: number,
      title: string,
      arabic: string,
      presetId: string | null,
      completed: boolean
    ) => {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
      if (completed) {
        void syncSessionToSupabase({
          nextCount,
          nextTarget,
          title,
          arabic,
          presetId,
          completed: true,
        });
        return;
      }
      syncTimerRef.current = setTimeout(() => {
        void syncSessionToSupabase({
          nextCount,
          nextTarget,
          title,
          arabic,
          presetId,
          completed: false,
        });
      }, 450);
    },
    [syncSessionToSupabase]
  );

  React.useEffect(() => {
    return () => {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    };
  }, []);

  const handleTap = React.useCallback(() => {
    const now = Date.now();
    // Guard against accidental double-taps within 75ms
    if (now - lastTapRef.current < 75) return;
    lastTapRef.current = now;

    // If the previous round already completed, tapping again seamlessly starts a new round at 1
    const nextCount = count >= targetCount ? 1 : count + 1;
    if (count >= targetCount) {
      lastCompletedIdRef.current = null;
    }
    const hitTarget = nextCount === targetCount;
    setCount(nextCount);
    setJustCompleted(hitTarget);

    if (
      vibrationEnabled &&
      typeof navigator !== "undefined" &&
      "vibrate" in navigator
    ) {
      navigator.vibrate(hitTarget ? [35, 60, 45] : 15);
    }

    if (hitTarget) {
      toast({
        title: `MashaAllah! ${dhikrTitle} completed`,
        description: `Reached your target of ${targetCount}. Round saved automatically.`,
        variant: "success",
      });
      if (
        typeof window !== "undefined" &&
        "Notification" in window &&
        Notification.permission === "granted"
      ) {
        new Notification("Noor — Tasbih Target Reached", {
          body: `You completed ${targetCount}x ${dhikrTitle}.`,
        });
      }
      scheduleSync(
        nextCount,
        targetCount,
        dhikrTitle,
        arabicText,
        selectedPresetId || null,
        true
      );
    } else {
      scheduleSync(
        nextCount,
        targetCount,
        dhikrTitle,
        arabicText,
        selectedPresetId || null,
        false
      );
    }
  }, [
    count,
    targetCount,
    vibrationEnabled,
    dhikrTitle,
    arabicText,
    selectedPresetId,
    toast,
    scheduleSync,
  ]);

  const handleUndo = () => {
    if (count <= 0) return;
    const nextCount = count - 1;
    // If reverting a just-completed round, reopen that session instead of creating a duplicate
    if (justCompleted && lastCompletedIdRef.current && !activeSessionRef.current) {
      activeSessionRef.current = lastCompletedIdRef.current;
      setActiveSessionId(lastCompletedIdRef.current);
      lastCompletedIdRef.current = null;
    }
    setCount(nextCount);
    setJustCompleted(false);
    scheduleSync(
      nextCount,
      targetCount,
      dhikrTitle,
      arabicText,
      selectedPresetId || null,
      false
    );
  };

  const handleConfirmReset = async () => {
    setCount(0);
    setJustCompleted(false);
    lastCompletedIdRef.current = null;
    setResetConfirmOpen(false);
    if (activeSessionRef.current) {
      const idToDelete = activeSessionRef.current;
      setActiveSessionId(null);
      activeSessionRef.current = null;
      await fetch(`/api/tasbih/sessions/${idToDelete}`, { method: "DELETE" });
      setSessions((prev) => prev.filter((s) => s.id !== idToDelete));
    }
    toast({ title: "Counter reset to 0", variant: "info" });
  };

  const handleSelectPreset = async (preset: TasbihPreset) => {
    if (count > 0 && count < targetCount && activeSessionRef.current) {
      await syncSessionToSupabase({
        nextCount: count,
        nextTarget: targetCount,
        title: dhikrTitle,
        arabic: arabicText,
        presetId: selectedPresetId || null,
        completed: false,
      });
    }
    lastCompletedIdRef.current = null;
    setActiveSessionId(null);
    activeSessionRef.current = null;
    setSelectedPresetId(preset.id);
    setDhikrTitle(preset.title);
    setArabicText(preset.arabic_text);
    setTargetCount(preset.target_count);
    setCount(0);
    setJustCompleted(false);
  };

  const handleSavePreset = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = tasbihPresetSchema.safeParse({
      title: presetTitle,
      arabic_text: presetArabic,
      bangla_pronunciation: presetPron,
      bangla_meaning: presetMeaning,
      target_count: Number(presetTarget),
    });

    if (!parsed.success) {
      toast({
        title: "Invalid Dhikr preset",
        description: parsed.error.issues[0]?.message,
        variant: "error",
      });
      return;
    }

    setSavingPreset(true);
    try {
      if (editingPreset) {
        const res = await fetch(`/api/tasbih/presets/${editingPreset.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Could not update preset.");
        const updated = json.preset as TasbihPreset;
        setPresets((prev) =>
          prev.map((p) => (p.id === updated.id ? updated : p))
        );
        if (selectedPresetId === updated.id) {
          setDhikrTitle(updated.title);
          setArabicText(updated.arabic_text);
          setTargetCount(updated.target_count);
        }
        toast({ title: "Dhikr preset updated", variant: "success" });
      } else {
        const res = await fetch("/api/tasbih/presets", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Could not create preset.");
        const created = json.preset as TasbihPreset;
        setPresets((prev) => [...prev, created]);
        toast({ title: "Custom Dhikr added", variant: "success" });
      }
      setPresetModalOpen(false);
    } catch (err) {
      toast({
        title: "Could not save preset",
        description: err instanceof Error ? err.message : "Try again.",
        variant: "error",
      });
    } finally {
      setSavingPreset(false);
    }
  };

  const handleDeletePreset = async (preset: TasbihPreset) => {
    if (preset.is_default) return;
    const res = await fetch(`/api/tasbih/presets/${preset.id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      toast({
        title: "Delete failed",
        description: json.error || "Could not delete preset.",
        variant: "error",
      });
      return;
    }
    const nextPresets = presets.filter((p) => p.id !== preset.id);
    setPresets(nextPresets);
    if (selectedPresetId === preset.id && nextPresets[0]) {
      void handleSelectPreset(nextPresets[0]);
    }
    toast({ title: "Custom Dhikr removed", variant: "info" });
  };

  // Compute live stats including any unsynced in-progress count
  const stats = React.useMemo(() => {
    const base = computeTasbihStats(sessions);
    if (!activeSessionId && count > 0) {
      return {
        ...base,
        todayCount: base.todayCount + count,
        weeklyCount: base.weeklyCount + count,
      };
    }
    return base;
  }, [sessions, activeSessionId, count]);

  const progress = Math.min(1, targetCount > 0 ? count / targetCount : 0);
  const radius = 104;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-foreground">
            {t.tasbih.title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.tasbih.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2">
            <Vibrate className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium">{t.tasbih.vibration}</span>
            <Switch
              checked={vibrationEnabled}
              onCheckedChange={setVibrationEnabled}
              aria-label="Toggle vibration feedback"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => {
              setEditingPreset(null);
              setPresetTitle("");
              setPresetArabic("");
              setPresetPron("");
              setPresetMeaning("");
              setPresetTarget("33");
              setPresetModalOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            {t.tasbih.customDhikr}
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-xs">
          <p className="text-xs font-medium text-muted-foreground uppercase">
            {t.tasbih.todaysDhikr}
          </p>
          <p className="font-heading mt-2 text-3xl font-semibold text-primary">
            {stats.todayCount}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-xs">
          <p className="text-xs font-medium text-muted-foreground uppercase">
            {t.tasbih.last7Days}
          </p>
          <p className="font-heading mt-2 text-3xl font-semibold text-foreground">
            {stats.weeklyCount}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-xs">
          <p className="text-xs font-medium text-muted-foreground uppercase">
            {t.tasbih.completedRounds}
          </p>
          <p className="font-heading mt-2 text-3xl font-semibold text-accent">
            {stats.completedSessionsCount}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Interactive Counter */}
        <section className="min-w-0 overflow-hidden lg:col-span-7 rounded-3xl border border-border bg-card p-4 shadow-xs sm:p-8 flex flex-col items-center text-center">
          <div className="flex w-full items-center justify-between">
            <Badge variant="gold">
              <Sparkles className="h-3 w-3" />
              {dhikrTitle}
            </Badge>
            <button
              type="button"
              onClick={() => {
                setCustomTargetInput(String(targetCount));
                setTargetModalOpen(true);
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              {t.tasbih.target}: {targetCount} <Edit3 className="h-3 w-3" />
            </button>
          </div>

          <p
            dir="rtl"
            lang="ar"
            className="font-arabic mt-6 text-4xl leading-[1.9] text-foreground sm:text-5xl"
          >
            {arabicText}
          </p>

          {selectedPreset?.bangla_pronunciation && (
            <p className="font-bengali mt-2 text-lg font-medium text-primary">
              {selectedPreset.bangla_pronunciation}
            </p>
          )}
          {selectedPreset?.bangla_meaning && (
            <p className="font-bengali mt-1 text-sm text-muted-foreground">
              {selectedPreset.bangla_meaning}
            </p>
          )}

          {/* Circular Tap Button */}
          <div className="relative my-8 flex items-center justify-center">
            <svg
              className="h-60 w-60 -rotate-90 sm:h-64 sm:w-64"
              viewBox="0 0 240 240"
              aria-hidden="true"
            >
              <circle
                cx="120"
                cy="120"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                className="text-muted"
              />
              <circle
                cx="120"
                cy="120"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className={cn(
                  "transition-all duration-200",
                  justCompleted ? "text-accent" : "text-primary"
                )}
              />
            </svg>

            <button
              type="button"
              onClick={handleTap}
              onKeyDown={(e) => {
                if (e.repeat) return;
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault();
                  handleTap();
                }
              }}
              aria-label={`Count ${dhikrTitle}. Current count ${count} of ${targetCount}`}
              className="absolute flex h-44 w-44 flex-col items-center justify-center rounded-full bg-card-soft shadow-inner transition-transform duration-100 hover:bg-secondary/40 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-48 sm:w-48 cursor-pointer select-none"
            >
              <span className="font-heading text-5xl font-semibold text-foreground sm:text-6xl">
                {count}
              </span>
              <span className="mt-1 text-xs font-medium text-muted-foreground">
                {t.tasbih.of} {targetCount}
              </span>
              <span className="mt-3 text-[11px] font-semibold tracking-wider text-primary uppercase">
                {t.tasbih.tapToCount}
              </span>
            </button>
          </div>

          {justCompleted && (
            <div className="mb-5 flex items-center gap-2 rounded-xl border border-accent/40 bg-accent/15 px-4 py-2 text-sm font-medium text-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              {t.tasbih.targetReached}
            </div>
          )}

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleUndo}
              disabled={count <= 0}
            >
              <Undo2 className="h-4 w-4" />
              {t.tasbih.undo}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => setResetConfirmOpen(true)}
              disabled={count <= 0}
            >
              <RotateCcw className="h-4 w-4" />
              {t.tasbih.reset}
            </Button>
          </div>
        </section>

        {/* Presets & History */}
        <div className="min-w-0 lg:col-span-5 space-y-6">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-xs">
            <h2 className="font-heading text-lg font-semibold text-foreground">
              {t.tasbih.presetsTitle}
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {t.tasbih.presetsSub}
            </p>
            <div className="mt-4 space-y-2.5">
              {presets.map((preset) => {
                const active = preset.id === selectedPresetId;
                return (
                  <div
                    key={preset.id}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-xl border p-3 transition-colors",
                      active
                        ? "border-primary bg-secondary/45"
                        : "border-border bg-card hover:bg-muted/50"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {preset.title}
                        </p>
                        {preset.bangla_pronunciation && (
                          <p className="font-bengali truncate text-xs text-muted-foreground">
                            {preset.bangla_pronunciation}
                          </p>
                        )}
                      </div>
                      <div className="min-w-0 max-w-[46%] text-right shrink-0">
                        <p
                          dir="rtl"
                          className="font-arabic truncate text-base text-primary"
                        >
                          {preset.arabic_text}
                        </p>
                        <span className="text-[11px] text-muted-foreground">
                          Target {preset.target_count}
                        </span>
                      </div>
                    </button>

                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        aria-label={`Edit ${preset.title}`}
                        onClick={() => {
                          setEditingPreset(preset);
                          setPresetTitle(preset.title);
                          setPresetArabic(preset.arabic_text);
                          setPresetPron(preset.bangla_pronunciation);
                          setPresetMeaning(preset.bangla_meaning);
                          setPresetTarget(String(preset.target_count));
                          setPresetModalOpen(true);
                        }}
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      {!preset.is_default && (
                        <button
                          type="button"
                          aria-label={`Delete ${preset.title}`}
                          onClick={() => handleDeletePreset(preset)}
                          className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-xs">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4 text-accent" />
              <h2 className="font-heading text-lg font-semibold text-foreground">
                {t.tasbih.recentSessions}
              </h2>
            </div>
            {sessions.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                {t.tasbih.noSessions}
              </p>
            ) : (
              <div className="mt-3 space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {sessions.slice(0, 12).map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between rounded-xl border border-border/80 bg-card-soft px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {session.dhikr_title}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {formatDateTime(
                          session.completed_at ?? session.updated_at
                        )}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-primary">
                        {session.current_count} / {session.target_count}
                      </p>
                      <Badge
                        variant={session.is_completed ? "default" : "gold"}
                      >
                        {session.is_completed
                          ? t.tasbih.completed
                          : t.tasbih.inProgress}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Reset Confirmation */}
      <ConfirmDialog
        open={resetConfirmOpen}
        onClose={() => setResetConfirmOpen(false)}
        onConfirm={handleConfirmReset}
        title="Reset Current Count?"
        description={`Reset your current ${dhikrTitle} count (${count}) back to 0?`}
        confirmLabel="Reset to 0"
      />

      {/* Target Editor */}
      <Dialog
        open={targetModalOpen}
        onClose={() => setTargetModalOpen(false)}
        title="Customize Target Count"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const val = Number(customTargetInput);
            if (!Number.isInteger(val) || val < 1 || val > 100000) {
              toast({
                title: "Invalid target",
                description: "Please enter a whole number between 1 and 100,000.",
                variant: "error",
              });
              return;
            }
            setTargetCount(val);
            setTargetModalOpen(false);
          }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label htmlFor="custom-target">Target Count</Label>
            <Input
              id="custom-target"
              type="number"
              min={1}
              max={100000}
              required
              value={customTargetInput}
              onChange={(e) => setCustomTargetInput(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {[33, 34, 99, 100, 300, 1000].map((presetNum) => (
              <Button
                key={presetNum}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setCustomTargetInput(String(presetNum))}
              >
                {presetNum}
              </Button>
            ))}
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setTargetModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Apply Target</Button>
          </div>
        </form>
      </Dialog>

      {/* Add/Edit Preset Modal */}
      <Dialog
        open={presetModalOpen}
        onClose={() => setPresetModalOpen(false)}
        title={editingPreset ? "Edit Dhikr Preset" : "Add Custom Dhikr"}
      >
        <form onSubmit={handleSavePreset} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="preset-title">Dhikr Title *</Label>
            <Input
              id="preset-title"
              required
              placeholder="e.g., SubhanAllahi wa bihamdihi"
              value={presetTitle}
              onChange={(e) => setPresetTitle(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="preset-arabic">Arabic Text *</Label>
            <Input
              id="preset-arabic"
              dir="rtl"
              required
              className="font-arabic text-xl"
              placeholder="سُبْحَانَ اللَّهِ وَبِحَمْدِهِ"
              value={presetArabic}
              onChange={(e) => setPresetArabic(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="preset-pron">Bangla Pronunciation</Label>
            <Input
              id="preset-pron"
              className="font-bengali"
              placeholder="সুবহানাল্লাহি ওয়া বিহামদিহি"
              value={presetPron}
              onChange={(e) => setPresetPron(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="preset-meaning">Bangla Meaning</Label>
            <Input
              id="preset-meaning"
              className="font-bengali"
              placeholder="আল্লাহর পবিত্রতা ও প্রশংসা"
              value={presetMeaning}
              onChange={(e) => setPresetMeaning(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="preset-target">Target Count *</Label>
            <Input
              id="preset-target"
              type="number"
              min={1}
              max={100000}
              required
              value={presetTarget}
              onChange={(e) => setPresetTarget(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setPresetModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={savingPreset}>
              {savingPreset ? "Saving..." : "Save Preset"}
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
