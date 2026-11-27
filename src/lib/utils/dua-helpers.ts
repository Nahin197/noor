import { localizeDuaTitle, type AppLanguage } from "@/constants/i18n";
import type { Dua } from "@/types/database";

/**
 * Normalizes text for case-insensitive English search while preserving Bengali and Arabic Unicode.
 */
export function normalizeSearchText(text: string): string {
  return text.normalize("NFC").toLocaleLowerCase("en-US").trim();
}

/**
 * Checks whether a dua matches a search query across title (including Bangla localization),
 * Arabic, Bangla pronunciation, Bangla meaning, English translation, source reference, and tags.
 */
export function duaMatchesQuery(dua: Dua, query: string): boolean {
  const q = normalizeSearchText(query);
  if (!q) return true;

  const haystacks = [
    dua.title,
    localizeDuaTitle(dua.title, "bn"),
    dua.arabic_text,
    dua.bangla_pronunciation,
    dua.bangla_meaning,
    dua.english_translation ?? "",
    dua.source_reference ?? "",
    dua.category?.name ?? "",
    ...(dua.tags ?? []),
  ];

  return haystacks.some((item) => normalizeSearchText(item).includes(q));
}

/**
 * Formats a Dua into clean readable clipboard text for sharing or personal study.
 */
export function formatDuaForCopy(
  dua: Pick<
    Dua,
    | "title"
    | "arabic_text"
    | "bangla_pronunciation"
    | "bangla_meaning"
    | "english_translation"
    | "source_type"
    | "source_reference"
  >,
  mode: "arabic" | "pronunciation" | "meaning" | "complete",
  lang: AppLanguage = "en"
): string {
  if (mode === "arabic") return dua.arabic_text;
  if (mode === "pronunciation") return dua.bangla_pronunciation;
  if (mode === "meaning") return dua.bangla_meaning;

  const lines = [
    localizeDuaTitle(dua.title, lang),
    "",
    dua.arabic_text,
    "",
    `উচ্চারণ: ${dua.bangla_pronunciation}`,
    `অর্থ: ${dua.bangla_meaning}`,
  ];

  if (dua.english_translation) {
    lines.push(`English: ${dua.english_translation}`);
  }
  if (dua.source_reference) {
    lines.push(`Source (${dua.source_type}): ${dua.source_reference}`);
  }

  return lines.join("\n");
}

/**
 * Parses comma-separated tags cleanly without duplicates.
 */
export function parseTagsInput(raw: string): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const part of raw.split(",")) {
    const cleaned = part.trim();
    if (cleaned && !seen.has(cleaned.toLowerCase())) {
      seen.add(cleaned.toLowerCase());
      result.push(cleaned);
    }
  }
  return result;
}

/**
 * Formats an ISO timestamp into a human-friendly relative or local date string.
 */
export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}
