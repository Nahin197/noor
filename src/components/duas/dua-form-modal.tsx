"use client";

import * as React from "react";
import { duaSchema } from "@/lib/validations/noor";
import { parseTagsInput } from "@/lib/utils/dua-helpers";
import {
  localizeCategoryName,
  localizeDuaTitle,
  localizeSourceType,
} from "@/constants/i18n";
import { useLanguage } from "@/components/providers/language-provider";
import type { Category, Dua, SourceType } from "@/types/database";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form-controls";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";

interface DuaFormModalProps {
  open: boolean;
  onClose: () => void;
  categories: Category[];
  editingDua?: Dua | null;
  defaultCategoryId?: string;
  onSaved: (saved: Dua) => void;
}

function DuaFormInner({
  onClose,
  categories,
  editingDua,
  defaultCategoryId,
  onSaved,
}: Omit<DuaFormModalProps, "open">) {
  const { toast } = useToast();
  const { lang, t } = useLanguage();
  const [title, setTitle] = React.useState(editingDua?.title ?? "");
  const [arabicText, setArabicText] = React.useState(
    editingDua?.arabic_text ?? ""
  );
  const [banglaPronunciation, setBanglaPronunciation] = React.useState(
    editingDua?.bangla_pronunciation ?? ""
  );
  const [banglaMeaning, setBanglaMeaning] = React.useState(
    editingDua?.bangla_meaning ?? ""
  );
  const [englishTranslation, setEnglishTranslation] = React.useState(
    editingDua?.english_translation ?? ""
  );
  const [categoryId, setCategoryId] = React.useState(
    editingDua?.category_id ?? defaultCategoryId ?? categories[0]?.id ?? ""
  );
  const [sourceType, setSourceType] = React.useState<SourceType>(
    editingDua?.source_type ?? "Personal"
  );
  const [sourceReference, setSourceReference] = React.useState(
    editingDua?.source_reference ?? ""
  );
  const [tagsText, setTagsText] = React.useState(
    (editingDua?.tags ?? []).join(", ")
  );
  const [personalNotes, setPersonalNotes] = React.useState(
    editingDua?.personal_notes ?? ""
  );
  const [isFavorite, setIsFavorite] = React.useState(
    editingDua?.is_favorite ?? false
  );
  const [saving, setSaving] = React.useState(false);
  const [formError, setFormError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const parsed = duaSchema.safeParse({
      title,
      arabic_text: arabicText,
      bangla_pronunciation: banglaPronunciation,
      bangla_meaning: banglaMeaning,
      english_translation: englishTranslation,
      category_id: categoryId,
      source_type: sourceType,
      source_reference: sourceReference,
      personal_notes: personalNotes,
      tags: parseTagsInput(tagsText),
      is_favorite: isFavorite,
    });

    if (!parsed.success) {
      setFormError(
        parsed.error.issues[0]?.message ?? "Please check your inputs."
      );
      return;
    }

    setSaving(true);
    try {
      const payload = parsed.data;

      if (editingDua) {
        const res = await fetch(`/api/duas/${editingDua.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Could not update dua.");
        const data = json.dua as Dua;
        toast({
          title: t.duaForm.updatedToast,
          description: `"${localizeDuaTitle(data.title, lang)}" ${t.duaForm.savedDesc}`,
          variant: "success",
        });
        onSaved(data);
      } else {
        const res = await fetch("/api/duas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Could not add dua.");
        const data = json.dua as Dua;
        toast({
          title: t.duaForm.addedToast,
          description: `"${localizeDuaTitle(data.title, lang)}" ${t.duaForm.addedDesc}`,
          variant: "success",
        });
        onSaved(data);
      }
      onClose();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not save dua.";
      setFormError(message);
      toast({
        title: t.duaForm.saveFailed,
        description: message,
        variant: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {formError && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
        >
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="dua-title">{t.duaForm.titleLabel}</Label>
            <Input
              id="dua-title"
              required
              placeholder={t.duaForm.titlePlaceholder}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="dua-arabic">{t.duaForm.arabicLabel}</Label>
            <Textarea
              id="dua-arabic"
              dir="rtl"
              required
              rows={4}
              className="font-arabic text-2xl leading-[2.1] tracking-normal"
              placeholder="بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا"
              value={arabicText}
              onChange={(e) => setArabicText(e.target.value)}
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="dua-bangla-pron">
              {t.duaForm.banglaPronLabel}
            </Label>
            <Textarea
              id="dua-bangla-pron"
              required
              rows={2}
              className="font-bengali text-base leading-relaxed"
              placeholder="বিসমিকা আল্লাহুম্মা আমূতু ওয়া আহ্ইয়া"
              value={banglaPronunciation}
              onChange={(e) => setBanglaPronunciation(e.target.value)}
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="dua-bangla-meaning">
              {t.duaForm.banglaMeaningLabel}
            </Label>
            <Textarea
              id="dua-bangla-meaning"
              required
              rows={3}
              className="font-bengali text-base leading-relaxed"
              placeholder="হে আল্লাহ! আপনারই নামে আমি ঘুমাই এবং আপনারই নামে জাগ্রত হই।"
              value={banglaMeaning}
              onChange={(e) => setBanglaMeaning(e.target.value)}
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="dua-english">{t.duaForm.englishLabel}</Label>
            <Textarea
              id="dua-english"
              rows={2}
              placeholder="In Your name, O Allah, I die and I live."
              value={englishTranslation}
              onChange={(e) => setEnglishTranslation(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dua-category">{t.duaForm.categoryLabel}</Label>
            <Select
              id="dua-category"
              required
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {localizeCategoryName(cat.name, lang)}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dua-source-type">{t.duaForm.sourceTypeLabel}</Label>
            <Select
              id="dua-source-type"
              value={sourceType}
              onChange={(e) => setSourceType(e.target.value as SourceType)}
            >
              <option value="Quran">{localizeSourceType("Quran", lang)}</option>
              <option value="Hadith">{localizeSourceType("Hadith", lang)}</option>
              <option value="Other">{localizeSourceType("Other", lang)}</option>
              <option value="Personal">{localizeSourceType("Personal", lang)}</option>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dua-source-ref">{t.duaForm.sourceRefLabel}</Label>
            <Input
              id="dua-source-ref"
              placeholder={t.duaForm.sourceRefPlaceholder}
              value={sourceReference}
              onChange={(e) => setSourceReference(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dua-tags">{t.duaForm.tagsLabel}</Label>
            <Input
              id="dua-tags"
              placeholder={t.duaForm.tagsPlaceholder}
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="dua-notes">{t.duaForm.notesLabel}</Label>
            <Textarea
              id="dua-notes"
              rows={2}
              placeholder={t.duaForm.notesPlaceholder}
              value={personalNotes}
              onChange={(e) => setPersonalNotes(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-border bg-card-soft px-4 py-3">
          <div>
            <p className="text-sm font-medium text-foreground">
              {t.duaForm.favoriteLabel}
            </p>
            <p className="text-xs text-muted-foreground">
              {t.duaForm.favoriteDesc}
            </p>
          </div>
          <Switch
            checked={isFavorite}
            onCheckedChange={setIsFavorite}
            aria-label={t.duaForm.favoriteLabel}
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            {t.duaForm.cancel}
          </Button>
          <Button type="submit" disabled={saving}>
            {saving
              ? t.duaForm.saving
              : editingDua
                ? t.duaForm.saveChanges
                : t.duaForm.saveDua}
          </Button>
        </div>
      </form>
    </>
  );
}

export function DuaFormModal({
  open,
  onClose,
  categories,
  editingDua,
  defaultCategoryId,
  onSaved,
}: DuaFormModalProps) {
  const { t } = useLanguage();
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={editingDua ? t.duaForm.editTitle : t.duaForm.addTitle}
      description={t.duaForm.modalDesc}
      maxWidthClass="max-w-2xl"
    >
      {open && (
        <DuaFormInner
          key={editingDua?.id ?? `new-${defaultCategoryId ?? "default"}`}
          onClose={onClose}
          categories={categories}
          editingDua={editingDua}
          defaultCategoryId={defaultCategoryId}
          onSaved={onSaved}
        />
      )}
    </Dialog>
  );
}
