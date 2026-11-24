"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, Clock, History, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { formatDateTime } from "@/lib/utils/dua-helpers";
import type { ReadingHistoryItem } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useToast } from "@/components/ui/toast";

export function RecentlyReadClient({
  userId,
  initialHistory,
}: {
  userId: string;
  initialHistory: ReadingHistoryItem[];
}) {
  const { toast } = useToast();
  const [history, setHistory] =
    React.useState<ReadingHistoryItem[]>(initialHistory);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [clearing, setClearing] = React.useState(false);

  const handleClearHistory = async () => {
    setClearing(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("reading_history")
        .delete()
        .eq("user_id", userId);
      if (error) throw error;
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
            Recently Read
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Return directly to the supplications you opened most recently.
          </p>
        </div>

        {validItems.length > 0 && (
          <Button variant="outline" onClick={() => setConfirmOpen(true)}>
            <Trash2 className="h-4 w-4" />
            Clear Reading History
          </Button>
        )}
      </div>

      {validItems.length === 0 ? (
        <EmptyState
          icon={<History className="h-6 w-6" />}
          title="No reading history yet"
          description="When you open a dua to read it, Noor records it here so you can easily continue reading."
          action={
            <Link href="/duas">
              <Button>
                <BookOpen className="h-4 w-4" />
                Explore My Duas
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-5">
          {latest?.dua && (
            <div className="rounded-2xl border border-primary/25 bg-card p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="primary">Continue Reading</Badge>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  Last read {formatDateTime(latest.last_read_at)}
                </span>
              </div>
              <h2 className="font-heading mt-3 text-2xl font-semibold text-foreground">
                {latest.dua.title}
              </h2>
              <p
                dir="rtl"
                className="font-arabic mt-3 line-clamp-2 text-right text-2xl leading-[2.1] text-foreground"
              >
                {latest.dua.arabic_text}
              </p>
              <div className="mt-4 flex items-center justify-between">
                {latest.dua.category && (
                  <Badge>{latest.dua.category.name}</Badge>
                )}
                <Link href={`/dua/${latest.dua.id}`}>
                  <Button>Continue Reading</Button>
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
                        <Badge>{entry.dua.category.name}</Badge>
                      )}
                      <span className="text-xs text-muted-foreground">
                        Read {formatDateTime(entry.last_read_at)}
                      </span>
                    </div>
                    <h3 className="font-heading mt-2 text-lg font-semibold text-foreground">
                      {entry.dua.title}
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
                      Open Dua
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
