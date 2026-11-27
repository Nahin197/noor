"use client";

import * as React from "react";
import Link from "next/link";
import {
  BookOpen,
  Check,
  MoonStar,
  RefreshCw,
  Search,
  Sparkles,
  Sunrise,
  Wifi,
  WifiOff,
} from "lucide-react";
import { ADHKAR_CATALOG } from "@/constants/adhkar";
import { localizeCategoryName, localizeDuaTitle } from "@/constants/i18n";
import {
  loadOfflineSnapshot,
  type OfflineLibrarySnapshot,
} from "@/lib/offline/storage";
import { useLanguage } from "@/components/providers/language-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form-controls";
import type { AdhkarRoutine } from "@/types/database";
import { cn } from "@/lib/utils/cn";

export function OfflineFallbackClient() {
  const { lang, t } = useLanguage();
  const [snapshot, setSnapshot] =
    React.useState<OfflineLibrarySnapshot | null>(null);
  const [tab, setTab] = React.useState<"duas" | "adhkar" | "tasbih">("duas");
  const [query, setQuery] = React.useState("");
  const [expandedDuaId, setExpandedDuaId] = React.useState<string | null>(null);
  const [tasbihCount, setTasbihCount] = React.useState(0);
  const [tasbihTarget, setTasbihTarget] = React.useState(33);
  const [adhkarRoutine, setAdhkarRoutine] =
    React.useState<AdhkarRoutine>("morning");
  const [localAdhkarCounts, setLocalAdhkarCounts] = React.useState<
    Record<string, number>
  >({});
  const [isOnline, setIsOnline] = React.useState(false);

  React.useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setSnapshot(loadOfflineSnapshot());
      setIsOnline(navigator.onLine);
    });
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  const filteredDuas = React.useMemo(() => {
    const list = snapshot?.duas ?? [];
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        localizeDuaTitle(d.title, "bn").toLowerCase().includes(q) ||
        d.arabic_text.includes(query.trim()) ||
        d.bangla_pronunciation.toLowerCase().includes(q) ||
        d.bangla_meaning.toLowerCase().includes(q)
    );
  }, [snapshot, query]);

  const adhkarItems = React.useMemo(
    () => ADHKAR_CATALOG.filter((item) => item.routine === adhkarRoutine),
    [adhkarRoutine]
  );

  return (
    <div
      className={cn(
        "min-h-screen bg-background px-4 py-8 text-foreground sm:px-6",
        lang === "bn" && "font-bengali"
      )}
    >
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <MoonStar className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-heading text-2xl font-semibold">
                  {t.pwa.offlineTitle}
                </h1>
                <Badge variant={isOnline ? "default" : "gold"}>
                  {isOnline ? (
                    <Wifi className="mr-1 h-3 w-3" />
                  ) : (
                    <WifiOff className="mr-1 h-3 w-3" />
                  )}
                  {isOnline
                    ? lang === "bn"
                      ? "অনলাইন"
                      : "Online"
                    : lang === "bn"
                      ? "অফলাইন"
                      : "Offline"}
                </Badge>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {t.pwa.offlineDesc}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isOnline ? (
              <Link href="/dashboard">
                <Button size="sm">
                  <RefreshCw className="h-4 w-4" />
                  {lang === "bn" ? "ড্যাশবোর্ডে যান" : "Return to Dashboard"}
                </Button>
              </Link>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.location.reload()}
              >
                <RefreshCw className="h-4 w-4" />
                {lang === "bn" ? "আবার চেষ্টা করুন" : "Retry"}
              </Button>
            )}
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant={tab === "duas" ? "default" : "outline"}
            onClick={() => setTab("duas")}
          >
            <BookOpen className="h-4 w-4" />
            {t.nav.myDuas} ({snapshot?.duas.length ?? 0})
          </Button>
          <Button
            type="button"
            variant={tab === "adhkar" ? "default" : "outline"}
            onClick={() => setTab("adhkar")}
          >
            <Sunrise className="h-4 w-4" />
            {t.nav.adhkar}
          </Button>
          <Button
            type="button"
            variant={tab === "tasbih" ? "default" : "outline"}
            onClick={() => setTab("tasbih")}
          >
            <Sparkles className="h-4 w-4" />
            {t.nav.tasbih}
          </Button>
        </div>

        {/* Offline Duas Reader */}
        {tab === "duas" && (
          <div className="space-y-4">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t.duas.searchPlaceholder}
                className="pl-10"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            {!snapshot || filteredDuas.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
                {snapshot
                  ? t.duas.noMatchTitle
                  : t.pwa.notSyncedYet}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredDuas.map((dua) => {
                  const open = expandedDuaId === dua.id;
                  return (
                    <article
                      key={dua.id}
                      className="rounded-2xl border border-border bg-card p-5 shadow-xs"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedDuaId(open ? null : dua.id)
                        }
                        className="w-full text-left"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h2 className="font-heading text-lg font-semibold">
                            {localizeDuaTitle(dua.title, lang)}
                          </h2>
                          {dua.category && (
                            <Badge>
                              {localizeCategoryName(dua.category.name, lang)}
                            </Badge>
                          )}
                        </div>
                        <p
                          dir="rtl"
                          className="font-arabic mt-3 text-right text-2xl leading-[2.1]"
                        >
                          {dua.arabic_text}
                        </p>
                      </button>

                      {(open || filteredDuas.length <= 5) && (
                        <div className="mt-4 space-y-2 border-t border-border pt-3 text-sm">
                          <p className="font-bengali text-foreground/90">
                            {dua.bangla_pronunciation}
                          </p>
                          <p className="font-bengali text-muted-foreground">
                            {dua.bangla_meaning}
                          </p>
                          {dua.english_translation && (
                            <p className="text-xs text-muted-foreground">
                              {dua.english_translation}
                            </p>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Offline Adhkar Checklist */}
        {tab === "adhkar" && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(["morning", "evening", "after_salah"] as const).map((r) => (
                <Button
                  key={r}
                  type="button"
                  size="sm"
                  variant={adhkarRoutine === r ? "secondary" : "outline"}
                  onClick={() => setAdhkarRoutine(r)}
                >
                  {r === "morning"
                    ? t.adhkar.morning
                    : r === "evening"
                      ? t.adhkar.evening
                      : t.adhkar.afterSalah}
                </Button>
              ))}
            </div>

            <div className="space-y-3">
              {adhkarItems.map((item) => {
                const count = localAdhkarCounts[item.key] ?? 0;
                const done = count >= item.targetCount;
                return (
                  <div
                    key={item.key}
                    className="rounded-2xl border border-border bg-card p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <h3 className="font-heading font-semibold">
                          {lang === "bn" ? item.titleBn : item.titleEn}
                        </h3>
                        <p
                          dir="rtl"
                          className="font-arabic text-right text-2xl leading-[2]"
                        >
                          {item.arabicText}
                        </p>
                        <p className="font-bengali text-sm text-muted-foreground">
                          {item.banglaPronunciation}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={done}
                        onClick={() =>
                          setLocalAdhkarCounts((prev) => ({
                            ...prev,
                            [item.key]: Math.min(
                              item.targetCount,
                              (prev[item.key] ?? 0) + 1
                            ),
                          }))
                        }
                        className={cn(
                          "flex h-14 min-w-20 shrink-0 flex-col items-center justify-center rounded-xl border-2 px-3 font-semibold",
                          done
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-primary/40 bg-card-soft text-primary"
                        )}
                      >
                        {done ? (
                          <Check className="h-5 w-5" />
                        ) : (
                          <>
                            <span>
                              {count} / {item.targetCount}
                            </span>
                            <span className="text-[11px]">+1</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Offline Tasbih Counter */}
        {tab === "tasbih" && (
          <div className="flex flex-col items-center gap-5 rounded-3xl border border-border bg-card p-8 text-center">
            <p className="font-arabic text-3xl">سُبْحَانَ اللَّهِ</p>
            <div className="flex gap-2">
              {[33, 34, 99, 100].map((target) => (
                <Button
                  key={target}
                  size="sm"
                  variant={tasbihTarget === target ? "default" : "outline"}
                  onClick={() => {
                    setTasbihTarget(target);
                    setTasbihCount(0);
                  }}
                >
                  {target}
                </Button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                if (typeof navigator !== "undefined" && "vibrate" in navigator) {
                  navigator.vibrate(14);
                }
                setTasbihCount((c) => (c >= tasbihTarget ? 1 : c + 1));
              }}
              className="flex h-44 w-44 flex-col items-center justify-center rounded-full border-4 border-primary bg-primary/8 text-primary active:scale-95 transition-transform"
            >
              <span className="font-heading text-5xl font-bold">
                {tasbihCount}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">
                / {tasbihTarget}
              </span>
            </button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setTasbihCount(0)}
            >
              {t.tasbih.reset}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
