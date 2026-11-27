"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, Heart, Search, X } from "lucide-react";
import { duaMatchesQuery } from "@/lib/utils/dua-helpers";
import { localizeDuaTitle } from "@/constants/i18n";
import { useLanguage } from "@/components/providers/language-provider";
import type { Dua } from "@/types/database";
import { DuaCard } from "@/components/duas/dua-card";
import { Input, Select } from "@/components/ui/form-controls";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/ui/toast";

export function FavoritesClient({
  initialFavorites,
}: {
  initialFavorites: Dua[];
}) {
  const { toast } = useToast();
  const { lang, t } = useLanguage();
  const [duas, setDuas] = React.useState<Dua[]>(initialFavorites);
  const [query, setQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<"recent" | "alphabetical">("recent");

  const filtered = React.useMemo(() => {
    const matched = duas.filter((d) => duaMatchesQuery(d, query));
    return [...matched].sort((a, b) => {
      if (sortBy === "alphabetical") {
        return localizeDuaTitle(a.title, lang).localeCompare(
          localizeDuaTitle(b.title, lang)
        );
      }
      return (
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      );
    });
  }, [duas, query, sortBy, lang]);

  const handleRemoveFavorite = async (dua: Dua) => {
    setDuas((prev) => prev.filter((item) => item.id !== dua.id));
    try {
      const res = await fetch(`/api/duas/${dua.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_favorite: false }),
      });
      if (!res.ok) throw new Error("Could not update favorite");
      toast({
        title: "Removed from favorites",
        description: `"${localizeDuaTitle(dua.title, lang)}" is still in My Duas.`,
        variant: "info",
      });
    } catch (err) {
      setDuas((prev) => [dua, ...prev]);
      toast({
        title: "Could not update favorite",
        description: err instanceof Error ? err.message : "Try again.",
        variant: "error",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-semibold text-foreground">
          {t.favoritesPage.title}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {t.favoritesPage.subtitle}
        </p>
      </div>

      {duas.length > 0 && (
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              aria-label="Search favorites"
              placeholder={t.favoritesPage.searchPlaceholder}
              className="pl-10 pr-9"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:bg-muted"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <Select
            aria-label="Sort favorites"
            className="sm:w-48"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "recent" | "alphabetical")
            }
          >
            <option value="recent">{t.favoritesPage.recentlyUpdated}</option>
            <option value="alphabetical">{t.favoritesPage.alphabetical}</option>
          </Select>
        </div>
      )}

      {duas.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-6 w-6" />}
          title={t.favoritesPage.emptyTitle}
          description={t.favoritesPage.emptyDesc}
          action={
            <Link href="/duas">
              <Button>
                <BookOpen className="h-4 w-4" />
                {t.favoritesPage.browseMyDuas}
              </Button>
            </Link>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" />}
          title={t.favoritesPage.noMatchTitle}
          description={t.favoritesPage.noMatchDesc}
          action={
            <Button variant="outline" onClick={() => setQuery("")}>
              {t.favoritesPage.clearSearch}
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dua) => (
            <DuaCard
              key={dua.id}
              dua={dua}
              viewMode="grid"
              onToggleFavorite={handleRemoveFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
