"use client";

import * as React from "react";
import Link from "next/link";
import {
  BookOpen,
  Heart,
  LayoutGrid,
  List,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { AUTHENTIC_SAMPLE_DUAS } from "@/constants/defaults";
import { duaMatchesQuery } from "@/lib/utils/dua-helpers";
import type { Category, Dua } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/form-controls";
import { EmptyState } from "@/components/ui/empty-state";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { DuaCard } from "@/components/duas/dua-card";
import { DuaFormModal } from "@/components/duas/dua-form-modal";
import { useToast } from "@/components/ui/toast";

interface MyDuasClientProps {
  userId: string;
  initialDuas: Dua[];
  categories: Category[];
  readTimestamps: Record<string, string>;
  initialCategoryFilter?: string;
  initialQuery?: string;
}

type SortOption = "recent" | "alphabetical" | "recently-read";

export function MyDuasClient({
  userId,
  initialDuas,
  categories,
  readTimestamps,
  initialCategoryFilter = "all",
  initialQuery = "",
}: MyDuasClientProps) {
  const { toast } = useToast();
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
        return a.title.localeCompare(b.title);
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
  }, [duas, categoryFilter, favoritesOnly, query, sortBy, readTimestamps]);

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
    const supabase = createClient();
    const { error } = await supabase
      .from("duas")
      .update({ is_favorite: nextVal })
      .eq("id", dua.id)
      .eq("user_id", userId);

    if (error) {
      setDuas((prev) =>
        prev.map((item) =>
          item.id === dua.id ? { ...item, is_favorite: !nextVal } : item
        )
      );
      toast({
        title: "Could not update favorite",
        description: error.message,
        variant: "error",
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingDua) return;
    setDeleting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("duas")
        .delete()
        .eq("id", deletingDua.id)
        .eq("user_id", userId);
      if (error) throw error;
      setDuas((prev) => prev.filter((item) => item.id !== deletingDua.id));
      toast({
        title: "Dua deleted",
        description: `"${deletingDua.title}" was removed from your library.`,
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
      const supabase = createClient();
      const categoryByName = new Map(
        categories.map((c) => [c.name, c.id])
      );
      const fallbackId = categories[0]?.id ?? null;

      const rows = AUTHENTIC_SAMPLE_DUAS.map((sample) => ({
        user_id: userId,
        category_id: categoryByName.get(sample.categoryName) ?? fallbackId,
        title: sample.title,
        arabic_text: sample.arabic_text,
        bangla_pronunciation: sample.bangla_pronunciation,
        bangla_meaning: sample.bangla_meaning,
        english_translation: sample.english_translation,
        source_type: sample.source_type,
        source_reference: sample.source_reference,
        personal_notes: sample.personal_notes,
        tags: sample.tags,
        is_favorite: false,
        is_sample: true,
      }));

      const { data, error } = await supabase
        .from("duas")
        .insert(rows)
        .select("*, category:categories(*)");

      if (error) throw error;
      setDuas((prev) => [...((data as Dua[]) ?? []), ...prev]);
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
      const supabase = createClient();
      const { error } = await supabase
        .from("duas")
        .delete()
        .eq("user_id", userId)
        .eq("is_sample", true);
      if (error) throw error;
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
            My Duas
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Your private sanctuary of {duas.length} saved{" "}
            {duas.length === 1 ? "supplication" : "supplications"}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!hasSampleDuas ? (
            <Button
              variant="outline"
              onClick={handleLoadSamples}
              disabled={loadingSamples}
            >
              <Sparkles className="h-4 w-4 text-accent" />
              {loadingSamples ? "Adding..." : "Load Sample Duas"}
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={handleRemoveSamples}
              disabled={loadingSamples}
            >
              <Trash2 className="h-4 w-4" />
              Remove Samples
            </Button>
          )}

          <Button
            onClick={() => {
              setEditingDua(null);
              setFormOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Add New Dua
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
              placeholder="Search title, Arabic, Bangla pronunciation, meaning, or tags..."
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
                      {item.title}
                    </span>
                    <span className="font-arabic text-sm text-primary">
                      {item.arabic_text.slice(0, 28)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              aria-label="Filter by category"
              className="w-44"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Select>

            <Select
              aria-label="Sort duas"
              className="w-44"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
            >
              <option value="recent">Recently Added</option>
              <option value="alphabetical">Alphabetical (A-Z)</option>
              <option value="recently-read">Recently Read</option>
            </Select>

            <Button
              type="button"
              variant={favoritesOnly ? "gold" : "outline"}
              size="sm"
              onClick={() => setFavoritesOnly((prev) => !prev)}
            >
              <Heart
                className={`h-4 w-4 ${favoritesOnly ? "fill-current" : ""}`}
              />
              Favorites
            </Button>

            <div className="flex items-center rounded-xl border border-border bg-card-soft p-1">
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

        {(query || categoryFilter !== "all" || favoritesOnly) && (
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Showing <strong>{filteredDuas.length}</strong>{" "}
              {filteredDuas.length === 1 ? "result" : "results"}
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
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Results */}
      {duas.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="Your dua collection is empty"
          description="Begin by adding a personal dua with its Arabic text, Bangla pronunciation, and meaning—or load 4 verified sample duas to explore."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                onClick={() => {
                  setEditingDua(null);
                  setFormOpen(true);
                }}
              >
                <Plus className="h-4 w-4" />
                Add Your First Dua
              </Button>
              <Button
                variant="outline"
                onClick={handleLoadSamples}
                disabled={loadingSamples}
              >
                <Sparkles className="h-4 w-4 text-accent" />
                Load Sample Duas
              </Button>
            </div>
          }
        />
      ) : filteredDuas.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" />}
          title="No matching duas found"
          description="Try adjusting your search keywords, clearing category filters, or turning off the favorites filter."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategoryFilter("all");
                setFavoritesOnly(false);
              }}
            >
              Clear Search & Filters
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
        userId={userId}
        editingDua={editingDua}
        defaultCategoryId={
          categoryFilter !== "all" ? categoryFilter : undefined
        }
        onSaved={handleSaved}
      />

      <ConfirmDialog
        open={Boolean(deletingDua)}
        onClose={() => setDeletingDua(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Dua?"
        description={`Are you sure you want to permanently delete "${deletingDua?.title ?? ""}"? This action cannot be undone.`}
        confirmLabel="Delete Permanently"
        loading={deleting}
      />
    </div>
  );
}
