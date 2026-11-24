"use client";

import * as React from "react";
import { createClient } from "@/lib/supabase/client";
import { duaSchema } from "@/lib/validations/noor";
import { parseTagsInput } from "@/lib/utils/dua-helpers";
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
  userId: string;
  editingDua?: Dua | null;
  defaultCategoryId?: string;
  onSaved: (saved: Dua) => void;
}

function DuaFormInner({
  onClose,
  categories,
  userId,
  editingDua,
  defaultCategoryId,
  onSaved,
}: Omit<DuaFormModalProps, "open">) {
  const { toast } = useToast();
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
      const supabase = createClient();
      const payload = parsed.data;

      if (editingDua) {
        const { data, error } = await supabase
          .from("duas")
          .update(payload)
          .eq("id", editingDua.id)
          .eq("user_id", userId)
          .select("*, category:categories(*)")
          .single();

        if (error) throw error;
        toast({
          title: "Dua updated",
          description: `"${data.title}" has been saved.`,
          variant: "success",
        });
        onSaved(data as Dua);
      } else {
        const { data, error } = await supabase
          .from("duas")
          .insert({
            ...payload,
            user_id: userId,
            is_sample: false,
          })
          .select("*, category:categories(*)")
          .single();

        if (error) throw error;
        toast({
          title: "Dua added",
          description: `"${data.title}" is now in your library.`,
          variant: "success",
        });
        onSaved(data as Dua);
      }
      onClose();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not save dua.";
      setFormError(message);
      toast({
        title: "Save failed",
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
            <Label htmlFor="dua-title">Dua Title *</Label>
            <Input
              id="dua-title"
              required
              placeholder="e.g., Dua Before Sleeping"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="dua-arabic">Arabic Text (with Harakat) *</Label>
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
              Bangla Pronunciation (বাংলা উচ্চারণ) *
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
              Bangla Meaning (বাংলা অর্থ) *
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
            <Label htmlFor="dua-english">English Translation (Optional)</Label>
            <Textarea
              id="dua-english"
              rows={2}
              placeholder="In Your name, O Allah, I die and I live."
              value={englishTranslation}
              onChange={(e) => setEnglishTranslation(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dua-category">Category *</Label>
            <Select
              id="dua-category"
              required
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dua-source-type">Source Type</Label>
            <Select
              id="dua-source-type"
              value={sourceType}
              onChange={(e) => setSourceType(e.target.value as SourceType)}
            >
              <option value="Quran">Quran</option>
              <option value="Hadith">Hadith</option>
              <option value="Other">Other</option>
              <option value="Personal">Personal</option>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dua-source-ref">Source Reference (Optional)</Label>
            <Input
              id="dua-source-ref"
              placeholder="e.g., Sahih al-Bukhari 6324 or Surah 20:114"
              value={sourceReference}
              onChange={(e) => setSourceReference(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dua-tags">Tags (Comma separated)</Label>
            <Input
              id="dua-tags"
              placeholder="e.g., morning, protection, sunnah"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="dua-notes">Personal Notes (Optional)</Label>
            <Textarea
              id="dua-notes"
              rows={2}
              placeholder="Reflections, reminders, or when you like to recite this dua..."
              value={personalNotes}
              onChange={(e) => setPersonalNotes(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-border bg-card-soft px-4 py-3">
          <div>
            <p className="text-sm font-medium text-foreground">
              Mark as Favorite
            </p>
            <p className="text-xs text-muted-foreground">
              Pin this dua to your Favorites list for quick access.
            </p>
          </div>
          <Switch
            checked={isFavorite}
            onCheckedChange={setIsFavorite}
            aria-label="Mark dua as favorite"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : editingDua ? "Save Changes" : "Save Dua"}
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
  userId,
  editingDua,
  defaultCategoryId,
  onSaved,
}: DuaFormModalProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={editingDua ? "Edit Dua" : "Add New Dua"}
      description="Preserve a supplication with Arabic text, Bangla pronunciation, and translation."
      maxWidthClass="max-w-2xl"
    >
      {open && (
        <DuaFormInner
          key={editingDua?.id ?? `new-${defaultCategoryId ?? "default"}`}
          onClose={onClose}
          categories={categories}
          userId={userId}
          editingDua={editingDua}
          defaultCategoryId={defaultCategoryId}
          onSaved={onSaved}
        />
      )}
    </Dialog>
  );
}
