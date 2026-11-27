"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  Check,
  Copy,
  Edit3,
  Eye,
  EyeOff,
  Heart,
  Minus,
  Plus,
  Share2,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from "lucide-react";
import { formatDuaForCopy } from "@/lib/utils/dua-helpers";
import { localizeCategoryName, localizeSourceType } from "@/constants/i18n";
import { useLanguage } from "@/components/providers/language-provider";
import type { Dua, UserSettings } from "@/types/database";
import { DEFAULT_USER_SETTINGS } from "@/constants/defaults";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/form-controls";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils/cn";
import { ShareDuaModal } from "@/components/duas/share-dua-modal";

interface DuaReaderClientProps {
  userId: string;
  initialDua: Dua;
  initialSettings: UserSettings | null;
}

export function DuaReaderClient({
  userId,
  initialDua,
  initialSettings,
}: DuaReaderClientProps) {
  const { toast } = useToast();
  const { lang, t } = useLanguage();
  const [dua, setDua] = React.useState<Dua>(initialDua);

  const [arabicSize, setArabicSize] = React.useState(
    initialSettings?.arabic_font_size ?? DEFAULT_USER_SETTINGS.arabic_font_size
  );
  const [banglaSize, setBanglaSize] = React.useState(
    initialSettings?.bangla_font_size ?? DEFAULT_USER_SETTINGS.bangla_font_size
  );
  const [englishSize, setEnglishSize] = React.useState(
    initialSettings?.english_font_size ?? DEFAULT_USER_SETTINGS.english_font_size
  );
  const [showArabic, setShowArabic] = React.useState(
    initialSettings?.show_arabic ?? true
  );
  const [showPronunciation, setShowPronunciation] = React.useState(
    initialSettings?.show_bangla_pronunciation ?? true
  );
  const [showMeaning, setShowMeaning] = React.useState(
    initialSettings?.show_bangla_meaning ?? true
  );
  const [showEnglish, setShowEnglish] = React.useState(
    initialSettings?.show_english_translation ?? true
  );
  const arabicFont = initialSettings?.arabic_font ?? "amiri";

  const [showControls, setShowControls] = React.useState(false);
  const [shareOpen, setShareOpen] = React.useState(false);
  const [copyMenuOpen, setCopyMenuOpen] = React.useState(false);
  const [copiedMode, setCopiedMode] = React.useState<string | null>(null);
  const [bookmarked, setBookmarked] = React.useState(false);
  const [speaking, setSpeaking] = React.useState(false);

  const [editingNotes, setEditingNotes] = React.useState(false);
  const [notesDraft, setNotesDraft] = React.useState(
    initialDua.personal_notes ?? ""
  );
  const [savingNotes, setSavingNotes] = React.useState(false);

  React.useEffect(() => {
    const key = `noor:bookmarks:${userId}`;
    const raf = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(key);
        if (raw) {
          const ids = JSON.parse(raw) as string[];
          setBookmarked(ids.includes(dua.id));
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [userId, dua.id]);

  React.useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const persistReadingPrefs = async (
    patch: Partial<{
      arabic_font_size: number;
      bangla_font_size: number;
      english_font_size: number;
      show_arabic: boolean;
      show_bangla_pronunciation: boolean;
      show_bangla_meaning: boolean;
      show_english_translation: boolean;
    }>
  ) => {
    await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
  };

  const adjustSize = (
    target: "arabic" | "bangla" | "english",
    delta: number
  ) => {
    if (target === "arabic") {
      const next = Math.min(56, Math.max(20, arabicSize + delta));
      setArabicSize(next);
      persistReadingPrefs({ arabic_font_size: next });
    } else if (target === "bangla") {
      const next = Math.min(32, Math.max(14, banglaSize + delta));
      setBanglaSize(next);
      persistReadingPrefs({ bangla_font_size: next });
    } else {
      const next = Math.min(28, Math.max(12, englishSize + delta));
      setEnglishSize(next);
      persistReadingPrefs({ english_font_size: next });
    }
  };

  const toggleSection = (
    field:
      | "show_arabic"
      | "show_bangla_pronunciation"
      | "show_bangla_meaning"
      | "show_english_translation",
    nextVal: boolean
  ) => {
    if (field === "show_arabic") setShowArabic(nextVal);
    if (field === "show_bangla_pronunciation") setShowPronunciation(nextVal);
    if (field === "show_bangla_meaning") setShowMeaning(nextVal);
    if (field === "show_english_translation") setShowEnglish(nextVal);
    persistReadingPrefs({ [field]: nextVal });
  };

  const handleToggleFavorite = async () => {
    const nextVal = !dua.is_favorite;
    setDua((prev) => ({ ...prev, is_favorite: nextVal }));
    try {
      const res = await fetch(`/api/duas/${dua.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_favorite: nextVal }),
      });
      if (!res.ok) throw new Error("Could not update favorite");
      toast({
        title: nextVal ? "Added to Favorites" : "Removed from Favorites",
        variant: "success",
      });
    } catch (err) {
      setDua((prev) => ({ ...prev, is_favorite: !nextVal }));
      toast({
        title: "Could not update favorite",
        description: err instanceof Error ? err.message : "Try again.",
        variant: "error",
      });
    }
  };

  const handleToggleBookmark = () => {
    const key = `noor:bookmarks:${userId}`;
    try {
      const raw = window.localStorage.getItem(key);
      const list = raw ? (JSON.parse(raw) as string[]) : [];
      const next = bookmarked
        ? list.filter((id) => id !== dua.id)
        : Array.from(new Set([...list, dua.id]));
      window.localStorage.setItem(key, JSON.stringify(next));
      setBookmarked(!bookmarked);
      toast({
        title: !bookmarked ? "Bookmarked for reading" : "Bookmark removed",
        variant: "success",
      });
    } catch {
      setBookmarked(!bookmarked);
    }
  };

  const handleCopy = async (
    mode: "arabic" | "pronunciation" | "meaning" | "complete"
  ) => {
    try {
      const text = formatDuaForCopy(dua, mode);
      await navigator.clipboard.writeText(text);
      setCopiedMode(mode);
      setCopyMenuOpen(false);
      toast({
        title: "Copied to clipboard",
        description:
          mode === "complete"
            ? "Complete dua copied."
            : `Copied ${mode} text.`,
        variant: "success",
      });
      setTimeout(() => setCopiedMode(null), 1800);
    } catch {
      toast({
        title: "Clipboard unavailable",
        description: "Please copy the text manually.",
        variant: "error",
      });
    }
  };

  const handleAudioToggle = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      toast({
        title: "Audio recitation unavailable",
        description: "Your browser does not support speech synthesis.",
        variant: "info",
      });
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    const arabicVoice = voices.find((v) =>
      v.lang.toLowerCase().startsWith("ar")
    );
    const utterance = new SpeechSynthesisUtterance(dua.arabic_text);
    utterance.lang = arabicVoice?.lang ?? "ar-SA";
    if (arabicVoice) utterance.voice = arabicVoice;
    utterance.rate = 0.85;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => {
      setSpeaking(false);
      toast({
        title: "Arabic voice unavailable on this device",
        description:
          "Install an Arabic system voice or read directly from the text below.",
        variant: "info",
      });
    };

    window.speechSynthesis.cancel();
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleSaveNotes = async () => {
    setSavingNotes(true);
    try {
      const cleaned = notesDraft.trim() || null;
      const res = await fetch(`/api/duas/${dua.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ personal_notes: cleaned }),
      });
      if (!res.ok) throw new Error("Failed to save notes");
      setDua((prev) => ({ ...prev, personal_notes: cleaned }));
      setEditingNotes(false);
      toast({
        title: "Personal notes saved",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Failed to save notes",
        description: err instanceof Error ? err.message : "Try again.",
        variant: "error",
      });
    } finally {
      setSavingNotes(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-16">
      {/* Reading Header */}
      <header className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/duas"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.reader.backToDuas}
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleToggleFavorite}
              aria-label={
                dua.is_favorite ? "Remove from favorites" : "Add to favorites"
              }
            >
              <Heart
                className={cn(
                  "h-4 w-4",
                  dua.is_favorite && "fill-accent text-accent"
                )}
              />
              {dua.is_favorite ? t.reader.favorited : t.reader.favorite}
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleToggleBookmark}
              aria-label="Bookmark dua"
            >
              <Bookmark
                className={cn(
                  "h-4 w-4",
                  bookmarked && "fill-primary text-primary"
                )}
              />
              {bookmarked ? t.reader.bookmarked : t.reader.bookmark}
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAudioToggle}
              aria-label={speaking ? "Stop audio recitation" : "Listen to Arabic"}
            >
              {speaking ? (
                <VolumeX className="h-4 w-4 text-primary" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
              {speaking ? t.reader.stop : t.reader.listen}
            </Button>

            <div className="relative">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCopyMenuOpen((v) => !v)}
              >
                {copiedMode ? (
                  <Check className="h-4 w-4 text-primary" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {t.reader.copy}
              </Button>
              {copyMenuOpen && (
                <div className="absolute left-0 z-30 mt-2 w-56 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-card p-1.5 shadow-lg sm:left-auto sm:right-0">
                  <button
                    type="button"
                    onClick={() => handleCopy("arabic")}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                  >
                    {t.reader.copyArabic}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy("pronunciation")}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                  >
                    {t.reader.copyPronunciation}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy("meaning")}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                  >
                    {t.reader.copyMeaning}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy("complete")}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-primary hover:bg-muted"
                  >
                    {t.reader.copyComplete}
                  </button>
                </div>
              )}
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShareOpen(true)}
            >
              <Share2 className="h-4 w-4" />
              {t.share.btn}
            </Button>

            <Button
              type="button"
              variant={showControls ? "secondary" : "outline"}
              size="sm"
              onClick={() => setShowControls((v) => !v)}
              aria-expanded={showControls}
            >
              <SlidersHorizontal className="h-4 w-4" />
              {t.reader.textDisplay}
            </Button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {dua.category && (
            <Badge>{localizeCategoryName(dua.category.name, lang)}</Badge>
          )}
          {dua.is_sample && <Badge variant="gold">{t.duas.sampleBadge}</Badge>}
          {dua.tags?.map((tag) => (
            <Badge key={tag} variant="outline">
              #{tag}
            </Badge>
          ))}
        </div>

        <h1 className="font-heading mt-3 text-3xl font-semibold leading-snug text-foreground sm:text-4xl">
          {dua.title}
        </h1>

        {/* Reading Preferences Drawer */}
        {showControls && (
          <div className="mt-5 rounded-2xl border border-border bg-card-soft p-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="flex items-center justify-between rounded-xl bg-card px-3 py-2 border border-border">
                <span className="text-xs font-medium">{t.reader.arabicSize}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Decrease Arabic font size"
                    onClick={() => adjustSize("arabic", -2)}
                    className="rounded-lg p-1 hover:bg-muted"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center text-xs font-semibold">
                    {arabicSize}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase Arabic font size"
                    onClick={() => adjustSize("arabic", 2)}
                    className="rounded-lg p-1 hover:bg-muted"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-card px-3 py-2 border border-border">
                <span className="text-xs font-medium">{t.reader.banglaSize}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Decrease Bangla font size"
                    onClick={() => adjustSize("bangla", -1)}
                    className="rounded-lg p-1 hover:bg-muted"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center text-xs font-semibold">
                    {banglaSize}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase Bangla font size"
                    onClick={() => adjustSize("bangla", 1)}
                    className="rounded-lg p-1 hover:bg-muted"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-card px-3 py-2 border border-border">
                <span className="text-xs font-medium">{t.reader.englishSize}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Decrease English font size"
                    onClick={() => adjustSize("english", -1)}
                    className="rounded-lg p-1 hover:bg-muted"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center text-xs font-semibold">
                    {englishSize}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase English font size"
                    onClick={() => adjustSize("english", 1)}
                    className="rounded-lg p-1 hover:bg-muted"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant={showArabic ? "secondary" : "outline"}
                onClick={() => toggleSection("show_arabic", !showArabic)}
              >
                {showArabic ? (
                  <Eye className="h-3.5 w-3.5" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" />
                )}
                {t.reader.arabicLabel}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={showPronunciation ? "secondary" : "outline"}
                onClick={() =>
                  toggleSection(
                    "show_bangla_pronunciation",
                    !showPronunciation
                  )
                }
              >
                {showPronunciation ? (
                  <Eye className="h-3.5 w-3.5" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" />
                )}
                {t.reader.banglaPronLabel}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={showMeaning ? "secondary" : "outline"}
                onClick={() =>
                  toggleSection("show_bangla_meaning", !showMeaning)
                }
              >
                {showMeaning ? (
                  <Eye className="h-3.5 w-3.5" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" />
                )}
                {t.reader.banglaMeaningLabel}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={showEnglish ? "secondary" : "outline"}
                onClick={() =>
                  toggleSection("show_english_translation", !showEnglish)
                }
              >
                {showEnglish ? (
                  <Eye className="h-3.5 w-3.5" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" />
                )}
                {t.reader.englishLabel}
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Section 1: Original Arabic */}
      {showArabic && (
        <section className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-10">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              {t.reader.originalArabic}
            </span>
            <button
              type="button"
              onClick={() => handleCopy("arabic")}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
            >
              <Copy className="h-3.5 w-3.5" /> {t.reader.copyArabic}
            </button>
          </div>
          <p
            dir="rtl"
            lang="ar"
            style={{ fontSize: `${arabicSize}px` }}
            className={cn(
              "text-right leading-[2.3] text-foreground whitespace-pre-line break-words",
              arabicFont === "noto-naskh"
                ? "font-arabic-naskh"
                : "font-arabic"
            )}
          >
            {dua.arabic_text}
          </p>
        </section>
      )}

      {/* Section 2: Bangla Pronunciation */}
      {showPronunciation && (
        <section className="rounded-2xl border border-border bg-card p-6 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              {t.reader.banglaPronHeader}
            </span>
            <button
              type="button"
              onClick={() => handleCopy("pronunciation")}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
            >
              <Copy className="h-3.5 w-3.5" /> {t.reader.copy}
            </button>
          </div>
          <p
            lang="bn"
            style={{ fontSize: `${banglaSize}px` }}
            className="font-bengali leading-[1.9] text-foreground whitespace-pre-line"
          >
            {dua.bangla_pronunciation}
          </p>
        </section>
      )}

      {/* Section 3: Bangla Meaning */}
      {showMeaning && (
        <section className="rounded-2xl border border-border bg-card-soft p-6 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              {t.reader.banglaMeaningHeader}
            </span>
            <button
              type="button"
              onClick={() => handleCopy("meaning")}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
            >
              <Copy className="h-3.5 w-3.5" /> {t.reader.copy}
            </button>
          </div>
          <p
            lang="bn"
            style={{ fontSize: `${banglaSize}px` }}
            className="font-bengali leading-[1.9] text-foreground whitespace-pre-line"
          >
            {dua.bangla_meaning}
          </p>
        </section>
      )}

      {/* Section 4: English Translation */}
      {showEnglish && dua.english_translation && (
        <section className="rounded-2xl border border-border bg-card p-6 shadow-xs">
          <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            {t.reader.englishHeader}
          </span>
          <p
            style={{ fontSize: `${englishSize}px` }}
            className="mt-3 leading-relaxed text-foreground/90 whitespace-pre-line"
          >
            {dua.english_translation}
          </p>
        </section>
      )}

      {/* Section 5: Source & Reference */}
      <section className="rounded-2xl border border-border bg-card p-6 shadow-xs">
        <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          {t.reader.sourceHeader}
        </span>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-foreground">
          <Badge variant="gold">
            {localizeSourceType(dua.source_type, lang)}
          </Badge>
          <span>{dua.source_reference || t.reader.noRef}</span>
        </div>
      </section>

      {/* Section 6: Personal Notes */}
      <section className="rounded-2xl border border-border bg-card p-6 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            {t.reader.notesHeader}
          </span>
          {!editingNotes && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setNotesDraft(dua.personal_notes ?? "");
                setEditingNotes(true);
              }}
            >
              <Edit3 className="h-3.5 w-3.5" />
              {dua.personal_notes ? t.reader.editNotes : t.reader.addNotes}
            </Button>
          )}
        </div>

        {editingNotes ? (
          <div className="mt-3 space-y-3">
            <Textarea
              rows={3}
              placeholder="Write reflections, context, or when you recite this dua..."
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
            />
            <div className="flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setEditingNotes(false)}
              >
                {t.reader.cancel}
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleSaveNotes}
                disabled={savingNotes}
              >
                {savingNotes ? "..." : t.reader.saveNotes}
              </Button>
            </div>
          </div>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground whitespace-pre-line">
            {dua.personal_notes || t.reader.noNotes}
          </p>
        )}
      </section>

      {shareOpen && (
        <ShareDuaModal
          open={shareOpen}
          onClose={() => setShareOpen(false)}
          dua={dua}
        />
      )}
    </div>
  );
}
