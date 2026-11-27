"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, Clock, History, Trash2 } from "lucide-react";
import { formatDateTime } from "@/lib/utils/dua-helpers";
import { localizeCategoryName, localizeDuaTitle } from "@/constants/i18n";
import { useLanguage } from "@/components/providers/language-provider";
import type { ReadingHistoryItem } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useToast } from "@/components/ui/toast";

export function RecentlyReadClient({
  initialHistory,
}: {
  initialHistory: ReadingHistoryItem[];
}) {
  const { toast } = useToast();
  const { lang, t } = useLanguage();
  const [history, setHistory] =
    React.useState<ReadingHistoryItem[]>(initialHistory);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [clearing, setClearing] = React.useState(false);

  const handleClearHistory = async () => {
    setClearing(true);
    try {
      const res = await fetch("/api/reading-history", { method: "DELETE" });
      if (!res.ok) throw new Error("Could not clear reading history");
      setHistory([]);
      setConfirmOpen(false);
      toast({
        title: "Reading history cleared",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Could not clear history",
        description: err instanceof Error ? err.message : "Try again.",
        variant: "error",
      });
    } finally {
      setClearing(false);
    }
  };

  const validItems = history.filter((item) => Boolean(item.dua));
  const latest = validItems[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-foreground">
            {t.recentlyReadPage.title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.recentlyReadPage.subtitle}
          </p>
        </div>

        {validItems.length > 0 && (
          <Button variant="outline" onClick={() => setConfirmOpen(true)}>
            <Trash2 className="h-4 w-4" />
            {t.recentlyReadPage.clearHistory}
          </Button>
        )}
      </div>

      {validItems.length === 0 ? (
        <EmptyState
          icon={<History className="h-6 w-6" />}
          title={t.recentlyReadPage.emptyTitle}
          description={t.recentlyReadPage.emptyDesc}
          action={
            <Link href="/duas">
              <Button>
                <BookOpen className="h-4 w-4" />
                {t.recentlyReadPage.exploreDuas}
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-5">
          {latest?.dua && (
            <div className="rounded-2xl border border-primary/25 bg-card p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="primary">
                  {t.recentlyReadPage.continueReading}
                </Badge>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  {t.recentlyReadPage.lastRead}{" "}
                  {formatDateTime(latest.last_read_at)}
                </span>
              </div>
              <h2 className="font-heading mt-3 text-2xl font-semibold text-foreground">
                {localizeDuaTitle(latest.dua.title, lang)}
              </h2>
              <p
                dir="rtl"
                className="font-arabic mt-3 line-clamp-2 text-right text-2xl leading-[2.1] text-foreground"
              >
                {latest.dua.arabic_text}
              </p>
              <div className="mt-4 flex items-center justify-between">
                {latest.dua.category && (
                  <Badge>
                    {localizeCategoryName(latest.dua.category.name, lang)}
                  </Badge>
                )}
                <Link href={`/dua/${latest.dua.id}`}>
                  <Button>{t.recentlyReadPage.continueReading}</Button>
                </Link>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {validItems.map((entry) => {
              if (!entry.dua) return null;
              return (
                <div
                  key={entry.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-xs sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {entry.dua.category && (
                        <Badge>
                          {localizeCategoryName(entry.dua.category.name, lang)}
                        </Badge>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {t.recentlyReadPage.readPrefix}{" "}
                        {formatDateTime(entry.last_read_at)}
                      </span>
                    </div>
                    <h3 className="font-heading mt-2 text-lg font-semibold text-foreground">
                      {localizeDuaTitle(entry.dua.title, lang)}
                    </h3>
                    <p
                      dir="rtl"
                      className="font-arabic mt-1.5 line-clamp-1 text-right text-lg text-muted-foreground"
                    >
                      {entry.dua.arabic_text}
                    </p>
                  </div>
                  <Link href={`/dua/${entry.dua.id}`} className="shrink-0">
                    <Button variant="secondary" size="sm">
                      <BookOpen className="h-3.5 w-3.5" />
                      {t.recentlyReadPage.openDua}
                    </Button>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleClearHistory}
        title="Clear Reading History?"
        description="This will clear your recently read timeline. Your saved duas and favorites will not be affected."
        confirmLabel="Clear History"
        loading={clearing}
      />
    </div>
  );
}
