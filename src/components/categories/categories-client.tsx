"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Edit3, FolderHeart, Plus, Trash2 } from "lucide-react";
import { categorySchema } from "@/lib/validations/noor";
import { localizeCategoryName } from "@/constants/i18n";
import { useLanguage } from "@/components/providers/language-provider";
import type { Category } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import { Input, Label, Select, Textarea } from "@/components/ui/form-controls";
import {
  AVAILABLE_CATEGORY_ICONS,
  CategoryIcon,
} from "@/components/ui/category-icon";
import { EmptyState } from "@/components/ui/empty-state";
import { useToast } from "@/components/ui/toast";

interface CategoriesClientProps {
  initialCategories: Category[];
  duaCounts: Record<string, number>;
}

export function CategoriesClient({
  initialCategories,
  duaCounts: initialCounts,
}: CategoriesClientProps) {
  const { toast } = useToast();
  const { lang, t } = useLanguage();
  const [categories, setCategories] =
    React.useState<Category[]>(initialCategories);
  const [duaCounts, setDuaCounts] = React.useState(initialCounts);

  const [formOpen, setFormOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Category | null>(null);
  const [name, setName] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [icon, setIcon] = React.useState("BookOpen");
  const [saving, setSaving] = React.useState(false);
  const [formError, setFormError] = React.useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = React.useState<Category | null>(null);
  const [reassignToId, setReassignToId] = React.useState("");
  const [deleting, setDeleting] = React.useState(false);

  const openAdd = () => {
    setEditing(null);
    setName("");
    setDescription("");
    setIcon("BookOpen");
    setFormError(null);
    setFormOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditing(cat);
    setName(cat.name);
    setDescription(cat.description ?? "");
    setIcon(cat.icon);
    setFormError(null);
    setFormOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const parsed = categorySchema.safeParse({ name, description, icon });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Invalid category data.");
      return;
    }

    setSaving(true);
    try {
      if (editing) {
        const res = await fetch(`/api/categories/${editing.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Could not update category.");
        setCategories((prev) =>
          prev.map((c) =>
            c.id === editing.id ? (json.category as Category) : c
          )
        );
        toast({ title: "Category updated", variant: "success" });
      } else {
        const res = await fetch("/api/categories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Could not create category.");
        setCategories((prev) => [...prev, json.category as Category]);
        toast({ title: "Category created", variant: "success" });
      }
      setFormOpen(false);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Could not save category."
      );
    } finally {
      setSaving(false);
    }
  };

  const openDelete = (cat: Category) => {
    const others = categories.filter((c) => c.id !== cat.id);
    setReassignToId(others[0]?.id ?? "");
    setDeleteTarget(cat);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const count = duaCounts[deleteTarget.id] ?? 0;
    if (count > 0 && !reassignToId) {
      toast({
        title: "Select a destination category",
        description:
          "Please choose another category to reassign existing duas before deleting.",
        variant: "error",
      });
      return;
    }

    setDeleting(true);
    try {
      const qs =
        count > 0 && reassignToId
          ? `?reassignTo=${encodeURIComponent(reassignToId)}`
          : "";
      const res = await fetch(`/api/categories/${deleteTarget.id}${qs}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not delete category.");

      if (count > 0 && reassignToId) {
        setDuaCounts((prev) => ({
          ...prev,
          [reassignToId]: (prev[reassignToId] ?? 0) + count,
          [deleteTarget.id]: 0,
        }));
      }

      setCategories((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      toast({
        title: "Category deleted",
        description:
          count > 0
            ? `${count} duas were safely reassigned.`
            : `"${deleteTarget.name}" was removed.`,
        variant: "success",
      });
      setDeleteTarget(null);
    } catch (err) {
      toast({
        title: "Delete failed",
        description:
          err instanceof Error ? err.message : "Could not delete category.",
        variant: "error",
      });
    } finally {
      setDeleting(false);
    }
  };

  const targetCount = deleteTarget ? duaCounts[deleteTarget.id] ?? 0 : 0;
  const availableReassignTargets = categories.filter(
    (c) => c.id !== deleteTarget?.id
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-semibold text-foreground">
            {t.categoriesPage.title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.categoriesPage.subtitle}
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus className="h-4 w-4" />
          {t.categoriesPage.addCustom}
        </Button>
      </div>

      {categories.length === 0 ? (
        <EmptyState
          icon={<FolderHeart className="h-6 w-6" />}
          title={t.categoriesPage.emptyTitle}
          description={t.categoriesPage.emptyDesc}
          action={
            <Button onClick={openAdd}>
              <Plus className="h-4 w-4" />
              {t.categoriesPage.createCategory}
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const count = duaCounts[cat.id] ?? 0;
            return (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-xs transition-all hover:border-primary/35 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                      <CategoryIcon name={cat.icon} className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-1">
                      {!cat.is_default && (
                        <>
                          <button
                            type="button"
                            aria-label={`Edit ${cat.name}`}
                            onClick={() => openEdit(cat)}
                            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${cat.name}`}
                            onClick={() => openDelete(cat)}
                            className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <h2 className="font-heading text-lg font-semibold text-foreground">
                      {localizeCategoryName(cat.name, lang)}
                    </h2>
                    {cat.is_default && (
                      <Badge variant="outline">
                        {t.categoriesPage.defaultBadge}
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {cat.description || "Personal dua category."}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
                  <span className="text-xs font-medium text-muted-foreground">
                    {count}{" "}
                    {count === 1
                      ? t.categoriesPage.duaSingular
                      : t.categoriesPage.duaPlural}
                  </span>
                  <Link
                    href={`/duas?category=${cat.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    {t.categoriesPage.openCategory}{" "}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Dialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? "Edit Category" : "New Custom Category"}
      >
        {formError && (
          <div className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {formError}
          </div>
        )}
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="cat-name">Category Name *</Label>
            <Input
              id="cat-name"
              required
              placeholder="e.g., Family & Parents"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="cat-desc">Description (Optional)</Label>
            <Textarea
              id="cat-desc"
              rows={2}
              placeholder="Supplications for parents, children, and loved ones."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="cat-icon">Icon</Label>
            <Select
              id="cat-icon"
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
            >
              {AVAILABLE_CATEGORY_ICONS.map((ic) => (
                <option key={ic} value={ic}>
                  {ic}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setFormOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Category"}
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Delete / Reassign Modal */}
      <Dialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title={`Delete "${deleteTarget?.name ?? ""}"?`}
        description={
          targetCount > 0
            ? `This category currently holds ${targetCount} ${
                targetCount === 1 ? "dua" : "duas"
              }. Choose another category to reassign them to before deleting.`
            : "This custom category has no duas and will be permanently deleted."
        }
      >
        {targetCount > 0 && (
          <div className="mb-4 space-y-1.5">
            <Label htmlFor="reassign-cat">Reassign Duas To</Label>
            <Select
              id="reassign-cat"
              value={reassignToId}
              onChange={(e) => setReassignToId(e.target.value)}
            >
              {availableReassignTargets.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </div>
        )}
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => setDeleteTarget(null)}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={
              deleting || (targetCount > 0 && availableReassignTargets.length === 0)
            }
          >
            {deleting
              ? "Processing..."
              : targetCount > 0
              ? "Reassign & Delete"
              : "Delete Category"}
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
