"use client";

import * as React from "react";
import { Check, Download, PackagePlus, Sparkles, Trash2 } from "lucide-react";
import type { StarterPackId } from "@/constants/starter-packs";
import { localizeDuaTitle } from "@/constants/i18n";
import { useLanguage } from "@/components/providers/language-provider";
import type { Dua } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";

interface PackSummary {
  id: StarterPackId;
  titleEn: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  badgeEn: string;
  badgeBn: string;
  totalCount: number;
  importedCount: number;
  taggedCount: number;
  previewTitles: string[];
}

interface StarterPacksModalProps {
  open: boolean;
  onClose: () => void;
  onImported: (duas: Dua[]) => void;
  onRemoved: (removedIds: string[]) => void;
}

export function StarterPacksModal({
  open,
  onClose,
  onImported,
  onRemoved,
}: StarterPacksModalProps) {
  const { lang, t } = useLanguage();
  const { toast } = useToast();
  const [packs, setPacks] = React.useState<PackSummary[] | null>(null);
  const [busyPack, setBusyPack] = React.useState<StarterPackId | null>(null);

  const refreshPacks = React.useCallback(async () => {
    try {
      const res = await fetch("/api/duas/packs", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed");
      const json = (await res.json()) as { packs: PackSummary[] };
      setPacks(json.packs ?? []);
    } catch {
      setPacks((prev) => prev ?? []);
    }
  }, []);

  React.useEffect(() => {
    if (!open) return;
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch("/api/duas/packs", { cache: "no-store" });
        if (!res.ok) throw new Error("Failed");
        const json = (await res.json()) as { packs: PackSummary[] };
        if (!cancelled) setPacks(json.packs ?? []);
      } catch {
        if (!cancelled) setPacks((prev) => prev ?? []);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open]);

  const handleImport = async (packId: StarterPackId) => {
    setBusyPack(packId);
    try {
      const res = await fetch("/api/duas/packs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packId }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Import failed");
      const imported = (json.duas as Dua[]) ?? [];
      if (imported.length > 0) {
        onImported(imported);
      }
      toast({
        title: t.packs.importSuccess,
        description:
          lang === "bn"
            ? `${imported.length} টি নতুন দোয়া যোগ হয়েছে।`
            : `${imported.length} new duas added (${json.skippedCount ?? 0} already in library).`,
        variant: "success",
      });
      await refreshPacks();
    } catch (err) {
      toast({
        title: "Import failed",
        description: err instanceof Error ? err.message : "Try again later.",
        variant: "error",
      });
    } finally {
      setBusyPack(null);
    }
  };

  const handleRemove = async (packId: StarterPackId) => {
    setBusyPack(packId);
    try {
      const res = await fetch("/api/duas/packs", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packId }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Remove failed");
      const removedIds = (json.removedIds as string[]) ?? [];
      if (removedIds.length > 0) {
        onRemoved(removedIds);
      }
      toast({
        title: t.packs.removeSuccess,
        variant: "success",
      });
      await refreshPacks();
    } catch (err) {
      toast({
        title: "Remove failed",
        description: err instanceof Error ? err.message : "Try again later.",
        variant: "error",
      });
    } finally {
      setBusyPack(null);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t.packs.modalTitle}
      description={t.packs.modalDesc}
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-4">
        {packs === null ? (
          <div className="space-y-3">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-32 animate-pulse rounded-2xl border border-border bg-card-soft"
              />
            ))}
          </div>
        ) : (
          packs.map((pack) => {
            const fullyImported = pack.importedCount >= pack.totalCount;
            const busy = busyPack === pack.id;

            return (
              <article
                key={pack.id}
                className="rounded-2xl border border-border bg-card-soft p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="gold">
                        <Sparkles className="mr-1 h-3 w-3" />
                        {lang === "bn" ? pack.badgeBn : pack.badgeEn}
                      </Badge>
                      <Badge variant="outline">
                        {pack.totalCount} {t.packs.duasUnit}
                      </Badge>
                      {pack.importedCount > 0 && (
                        <Badge>
                          <Check className="mr-1 h-3 w-3" />
                          {pack.importedCount}/{pack.totalCount}{" "}
                          {t.packs.importedBadge}
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {lang === "bn" ? pack.titleBn : pack.titleEn}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    {!fullyImported && (
                      <Button
                        type="button"
                        size="sm"
                        disabled={busy}
                        onClick={() => void handleImport(pack.id)}
                      >
                        <Download className="h-3.5 w-3.5" />
                        {busy
                          ? t.packs.importing
                          : pack.importedCount > 0
                            ? t.packs.reimportBtn
                            : t.packs.importBtn}
                      </Button>
                    )}
                    {pack.taggedCount > 0 && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={busy}
                        onClick={() => void handleRemove(pack.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        {busy ? t.packs.removing : t.packs.removeBtn}
                      </Button>
                    )}
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {lang === "bn" ? pack.descriptionBn : pack.descriptionEn}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                  <PackagePlus className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span className="font-medium text-foreground">
                    {t.packs.previewLabel}
                  </span>
                  <span>
                    {pack.previewTitles
                      .map((title) => localizeDuaTitle(title, lang))
                      .join(" • ")}
                  </span>
                </div>
              </article>
            );
          })
        )}
      </div>
    </Dialog>
  );
}
