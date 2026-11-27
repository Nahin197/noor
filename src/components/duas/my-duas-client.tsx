"use client";

import * as React from "react";
import Link from "next/link";
import {
  BookOpen,
  Heart,
  LayoutGrid,
  List,
  PackagePlus,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { duaMatchesQuery } from "@/lib/utils/dua-helpers";
import { localizeCategoryName, localizeDuaTitle } from "@/constants/i18n";
import { useLanguage } from "@/components/providers/language-provider";
import type { Category, Dua } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/form-controls";
import { EmptyState } from "@/components/ui/empty-state";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { DuaCard } from "@/components/duas/dua-card";
import { DuaFormModal } from "@/components/duas/dua-form-modal";
import { StarterPacksModal } from "@/components/duas/starter-packs-modal";
import { useToast } from "@/components/ui/toast";

interface MyDuasClientProps {
  initialDuas: Dua[];
  categories: Category[];
  readTimestamps: Record<string, string>;
  initialCategoryFilter?: string;
  initialQuery?: string;
}

type SortOption = "recent" | "alphabetical" | "recently-read";

export function MyDuasClient({
  initialDuas,
  categories,
  readTimestamps,
  initialCategoryFilter = "all",
  initialQuery = "",
}: MyDuasClientProps) {
  const { toast } = useToast();
  const { lang, t } = useLanguage();
  const [duas, setDuas] = React.useState<Dua[]>(initialDuas);
  const [query, setQuery] = React.useState(initialQuery);
  const [showSuggestions, setShowSuggestions] = React.useState(false);
  const [categoryFilter, setCategoryFilter] = React.useState(
    initialCategoryFilter
  );
  const [favoritesOnly, setFavoritesOnly] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortOption>("recent");
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");

  const [formOpen, setFormOpen] = React.useState(false);
  const [packsOpen, setPacksOpen] = React.useState(false);
  const [editingDua, setEditingDua] = React.useState<Dua | null>(null);
  const [deletingDua, setDeletingDua] = React.useState<Dua | null>(null);
  const [deleting, setDeleting] = React.useState(false);
  const [loadingSamples, setLoadingSamples] = React.useState(false);

  const filteredDuas = React.useMemo(() => {
    const matched = duas.filter((d) => {
      if (categoryFilter !== "all" && d.category_id !== categoryFilter) {
        return false;
      }
      if (favoritesOnly && !d.is_favorite) {
        return false;
      }
      return duaMatchesQuery(d, query);
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "alphabetical") {
        return localizeDuaTitle(a.title, lang).localeCompare(
          localizeDuaTitle(b.title, lang)
        );
      }
      if (sortBy === "recently-read") {
        const aTime = readTimestamps[a.id]
          ? new Date(readTimestamps[a.id]).getTime()
          : 0;
        const bTime = readTimestamps[b.id]
          ? new Date(readTimestamps[b.id]).getTime()
          : 0;
        if (bTime !== aTime) return bTime - aTime;
      }
      return (
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    });
  }, [duas, categoryFilter, favoritesOnly, query, sortBy, readTimestamps, lang]);

  const searchSuggestions = React.useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return duas.filter((d) => duaMatchesQuery(d, q)).slice(0, 5);
  }, [duas, query]);

  const hasSampleDuas = React.useMemo(
    () => duas.some((d) => d.is_sample),
    [duas]
  );

  const handleToggleFavorite = async (dua: Dua) => {
    const nextVal = !dua.is_favorite;
    setDuas((prev) =>
      prev.map((item) =>
        item.id === dua.id ? { ...item, is_favorite: nextVal } : item
      )
    );
    try {
      const res = await fetch(`/api/duas/${dua.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_favorite: nextVal }),
      });
      if (!res.ok) throw new Error("Failed to update favorite");
    } catch (err) {
      setDuas((prev) =>
        prev.map((item) =>
          item.id === dua.id ? { ...item, is_favorite: !nextVal } : item
        )
      );
      toast({
        title: "Could not update favorite",
        description: err instanceof Error ? err.message : "Try again.",
        variant: "error",
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingDua) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/duas/${deletingDua.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not delete dua.");
      setDuas((prev) => prev.filter((item) => item.id !== deletingDua.id));
      toast({
        title: "Dua deleted",
        description: `"${localizeDuaTitle(deletingDua.title, lang)}" was removed from your library.`,
        variant: "success",
      });
      setDeletingDua(null);
    } catch (err) {
      toast({
        title: "Delete failed",
        description:
          err instanceof Error ? err.message : "Could not delete dua.",
        variant: "error",
      });
    } finally {
      setDeleting(false);
    }
  };

  const handleLoadSamples = async () => {
    setLoadingSamples(true);
    try {
      const res = await fetch("/api/duas/samples", { method: "POST" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not add samples.");
      setDuas((prev) => [...((json.duas as Dua[]) ?? []), ...prev]);
      toast({
        title: "Authentic sample duas added",
        description:
          "Sample duas are marked with a Sample badge and can be removed anytime.",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Could not add samples",
        description: err instanceof Error ? err.message : "Try again later.",
        variant: "error",
      });
    } finally {
      setLoadingSamples(false);
    }
  };

  const handleRemoveSamples = async () => {
    setLoadingSamples(true);
    try {
      const res = await fetch("/api/duas/samples", { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not remove samples.");
      setDuas((prev) => prev.filter((d) => !d.is_sample));
      toast({
        title: "Sample duas removed",
        description: "Only your personal duas remain.",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Could not remove samples",
        description: err instanceof Error ? err.message : "Try again later.",
        variant: "error",
      });
    } finally {
      setLoadingSamples(false);
    }
  };

  const handleSaved = (saved: Dua) => {
    setDuas((prev) => {
      const exists = prev.some((d) => d.id === saved.id);
      if (exists) {
        return prev.map((d) => (d.id === saved.id ? saved : d));
      }
      return [saved, ...prev];
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-foreground">
            {t.duas.title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.duas.subtitlePrefix} {duas.length}{" "}
            {duas.length === 1
              ? t.duas.savedCountSingle
              : t.duas.savedCountPlural}
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="gold"
            onClick={() => setPacksOpen(true)}
          >
            <PackagePlus className="h-4 w-4" />
            {t.packs.button}
          </Button>

          {!hasSampleDuas ? (
            <Button
              variant="outline"
              onClick={handleLoadSamples}
              disabled={loadingSamples}
            >
              <Sparkles className="h-4 w-4 text-accent" />
              {loadingSamples ? "..." : t.duas.loadSamples}
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={handleRemoveSamples}
              disabled={loadingSamples}
            >
              <Trash2 className="h-4 w-4" />
              {t.duas.removeSamples}
            </Button>
          )}

          <Button
            onClick={() => {
              setEditingDua(null);
              setFormOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            {t.duas.addNewDua}
          </Button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="rounded-2xl border border-border bg-card p-4 shadow-xs space-y-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              aria-label="Search duas"
              placeholder={t.duas.searchPlaceholder}
              className="pl-10 pr-9"
              value={query}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            {showSuggestions && searchSuggestions.length > 0 && (
              <div className="absolute z-20 mt-1.5 w-full rounded-xl border border-border bg-card p-1.5 shadow-lg">
                {searchSuggestions.map((item) => (
                  <Link
                    key={item.id}
                    href={`/dua/${item.id}`}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-muted"
                  >
                    <span className="font-medium text-foreground">
                      {localizeDuaTitle(item.title, lang)}
                    </span>
                    <span className="font-arabic text-sm text-primary">
                      {item.arabic_text.slice(0, 28)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <Select
              aria-label="Filter by category"
              className="w-full sm:w-44"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">{t.duas.allCategories}</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {localizeCategoryName(cat.name, lang)}
                </option>
              ))}
            </Select>

            <Select
              aria-label="Sort duas"
              className="w-full sm:w-44"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
            >
              <option value="recent">{t.duas.sortRecent}</option>
              <option value="alphabetical">{t.duas.sortAlpha}</option>
              <option value="recently-read">{t.duas.sortRecentlyRead}</option>
            </Select>

            <div className="flex items-center justify-between gap-2.5">
              <Button
                type="button"
                variant={favoritesOnly ? "gold" : "outline"}
                size="sm"
                onClick={() => setFavoritesOnly((prev) => !prev)}
                className="flex-1 sm:flex-initial"
              >
                <Heart
                  className={`h-4 w-4 ${favoritesOnly ? "fill-current" : ""}`}
                />
                {t.duas.favoritesOnly}
              </Button>

              <div className="flex items-center rounded-xl border border-border bg-card-soft p-1 shrink-0">
                <button
                  type="button"
                  aria-label="Grid view"
                  onClick={() => setViewMode("grid")}
                  className={`rounded-lg p-1.5 transition-colors ${
                    viewMode === "grid"
                      ? "bg-card text-foreground shadow-xs"
                      : "text-muted-foreground"
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  onClick={() => setViewMode("list")}
                  className={`rounded-lg p-1.5 transition-colors ${
                    viewMode === "list"
                      ? "bg-card text-foreground shadow-xs"
                      : "text-muted-foreground"
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {(query || categoryFilter !== "all" || favoritesOnly) && (
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {t.duas.showing} <strong>{filteredDuas.length}</strong>{" "}
              {filteredDuas.length === 1 ? t.duas.result : t.duas.results}
            </span>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategoryFilter("all");
                setFavoritesOnly(false);
              }}
              className="font-medium text-primary hover:underline"
            >
              {t.duas.resetFilters}
            </button>
          </div>
        )}
      </div>

      {/* Results */}
      {duas.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title={t.duas.emptyTitle}
          description={t.duas.emptyDesc}
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                onClick={() => {
                  setEditingDua(null);
                  setFormOpen(true);
                }}
              >
                <Plus className="h-4 w-4" />
                {t.duas.addFirstDua}
              </Button>
              <Button
                variant="outline"
                onClick={() => setPacksOpen(true)}
              >
                <PackagePlus className="h-4 w-4 text-primary" />
                {t.packs.button}
              </Button>
              <Button
                variant="outline"
                onClick={handleLoadSamples}
                disabled={loadingSamples}
              >
                <Sparkles className="h-4 w-4 text-accent" />
                {t.duas.loadSamples}
              </Button>
            </div>
          }
        />
      ) : filteredDuas.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" />}
          title={t.duas.noMatchTitle}
          description={t.duas.noMatchDesc}
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategoryFilter("all");
                setFavoritesOnly(false);
              }}
            >
              {t.duas.clearFilters}
            </Button>
          }
        />
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              : "space-y-3"
          }
        >
          {filteredDuas.map((dua) => (
            <DuaCard
              key={dua.id}
              dua={dua}
              viewMode={viewMode}
              onToggleFavorite={handleToggleFavorite}
              onEdit={(d) => {
                setEditingDua(d);
                setFormOpen(true);
              }}
              onDelete={(d) => setDeletingDua(d)}
            />
          ))}
        </div>
      )}

      <DuaFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        categories={categories}
        editingDua={editingDua}
        defaultCategoryId={
          categoryFilter !== "all" ? categoryFilter : undefined
        }
        onSaved={handleSaved}
      />

      <StarterPacksModal
        open={packsOpen}
        onClose={() => setPacksOpen(false)}
        onImported={(imported) =>
          setDuas((prev) => [...imported, ...prev])
        }
        onRemoved={(removedIds) => {
          const removeSet = new Set(removedIds);
          setDuas((prev) => prev.filter((d) => !removeSet.has(d.id)));
        }}
      />

      <ConfirmDialog
        open={Boolean(deletingDua)}
        onClose={() => setDeletingDua(null)}
        onConfirm={handleConfirmDelete}
        title={t.duas.deleteTitle}
        description={
          lang === "bn"
            ? `আপনি কি "${deletingDua ? localizeDuaTitle(deletingDua.title, lang) : ""}" স্থায়ীভাবে মুছে ফেলতে চান?`
            : `Are you sure you want to permanently delete "${deletingDua ? localizeDuaTitle(deletingDua.title, lang) : ""}"?`
        }
        confirmLabel={t.duas.deleteBtn}
        cancelLabel={t.duaForm.cancel}
        loading={deleting}
      />
    </div>
  );
}
