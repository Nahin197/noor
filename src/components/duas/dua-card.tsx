"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, Edit3, Heart, Share2, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { localizeCategoryName, localizeDuaTitle } from "@/constants/i18n";
import { useLanguage } from "@/components/providers/language-provider";
import type { Dua } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShareDuaModal } from "@/components/duas/share-dua-modal";

interface DuaCardProps {
  dua: Dua;
  viewMode: "grid" | "list";
  onToggleFavorite: (dua: Dua) => void;
  onEdit?: (dua: Dua) => void;
  onDelete?: (dua: Dua) => void;
}

export function DuaCard({
  dua,
  viewMode,
  onToggleFavorite,
  onEdit,
  onDelete,
}: DuaCardProps) {
  const { lang, t } = useLanguage();
  const [shareOpen, setShareOpen] = React.useState(false);
  const isList = viewMode === "list";
  const displayTitle = localizeDuaTitle(dua.title, lang);

  return (
    <>
    <article
      className={cn(
        "group rounded-2xl border border-border bg-card p-5 shadow-[0_2px_10px_rgba(18,61,50,0.03)] transition-all hover:border-primary/35 hover:shadow-md",
        isList && "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      )}
    >
      <div className={cn("min-w-0 flex-1", isList && "space-y-2")}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {dua.category && (
              <Badge>{localizeCategoryName(dua.category.name, lang)}</Badge>
            )}
            {dua.is_sample && <Badge variant="gold">{t.duas.sampleBadge}</Badge>}
          </div>
          {!isList && (
            <button
              type="button"
              onClick={() => onToggleFavorite(dua)}
              aria-label={
                dua.is_favorite ? "Remove from favorites" : "Add to favorites"
              }
              className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted"
            >
              <Heart
                className={cn(
                  "h-4 w-4 transition-colors",
                  dua.is_favorite
                    ? "fill-accent text-accent"
                    : "text-muted-foreground"
                )}
              />
            </button>
          )}
        </div>

        <Link href={`/dua/${dua.id}`} className="mt-3 block">
          <h3 className="font-heading text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
            {displayTitle}
          </h3>
        </Link>

        <Link href={`/dua/${dua.id}`} className="block">
          <p
            dir="rtl"
            className="font-arabic mt-3 line-clamp-2 text-right text-xl leading-[2] text-foreground/95"
          >
            {dua.arabic_text}
          </p>
        </Link>

        <p className="font-bengali mt-2 line-clamp-1 text-sm text-muted-foreground">
          {dua.bangla_pronunciation}
        </p>
      </div>

      <div
        className={cn(
          "flex items-center justify-between gap-2 pt-4",
          !isList && "mt-4 border-t border-border/70",
          isList && "shrink-0 pt-0"
        )}
      >
        <Link href={`/dua/${dua.id}`}>
          <Button size="sm" variant="secondary">
            <BookOpen className="h-3.5 w-3.5" />
            {t.duas.read}
          </Button>
        </Link>

        <div className="flex items-center gap-1">
          {isList && (
            <button
              type="button"
              onClick={() => onToggleFavorite(dua)}
              aria-label={
                dua.is_favorite ? "Remove from favorites" : "Add to favorites"
              }
              className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
            >
              <Heart
                className={cn(
                  "h-4 w-4",
                  dua.is_favorite && "fill-accent text-accent"
                )}
              />
            </button>
          )}
          <button
            type="button"
            onClick={() => setShareOpen(true)}
            aria-label={`Share ${displayTitle}`}
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Share2 className="h-4 w-4" />
          </button>
          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(dua)}
              aria-label={`Edit ${displayTitle}`}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Edit3 className="h-4 w-4" />
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(dua)}
              aria-label={`Delete ${displayTitle}`}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </article>
    {shareOpen && (
      <ShareDuaModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        dua={dua}
      />
    )}
    </>
  );
}
