export type ReciterId =
  | "ar.alafasy"
  | "ar.husary"
  | "ar.abdulbasitmurattal";

export interface ReciterOption {
  id: ReciterId;
  nameEn: string;
  nameBn: string;
}

export const CURATED_RECITERS: ReciterOption[] = [
  {
    id: "ar.alafasy",
    nameEn: "Mishary Rashid Alafasy",
    nameBn: "মিশারি রশিদ আল-আফাসি",
  },
  {
    id: "ar.husary",
    nameEn: "Mahmoud Khalil Al-Husary",
    nameBn: "মাহমুদ খলিল আল-হুসারি",
  },
  {
    id: "ar.abdulbasitmurattal",
    nameEn: "Abdul Basit (Murattal)",
    nameBn: "আব্দুল বাসিত (মুরাত্তাল)",
  },
];

// Official Medinan mushaf ayah counts for Surahs 1..114 (total = 6236).
export const SURAH_AYAH_COUNTS = [
  7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111,
  110, 98, 135, 112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45,
  83, 182, 88, 75, 85, 54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55,
  78, 96, 29, 22, 24, 13, 14, 11, 11, 18, 12, 12, 30, 52, 52, 44, 28, 28, 20, 56,
  40, 31, 50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19, 26, 30, 20, 15, 21, 11, 8,
  8, 19, 5, 8, 8, 11, 11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6,
] as const;

export const AUDIO_CACHE_NAME = "noor-audio-v2";

const EVERYAYAH_RECITER_FOLDERS: Record<ReciterId, string> = {
  "ar.alafasy": "Alafasy_128kbps",
  "ar.husary": "Husary_128kbps",
  "ar.abdulbasitmurattal": "Abdul_Basit_Murattal_192kbps",
};

export function toGlobalAyahNumber(surah: number, ayah: number): number | null {
  if (!Number.isInteger(surah) || !Number.isInteger(ayah)) return null;
  if (surah < 1 || surah > SURAH_AYAH_COUNTS.length) return null;
  const maxAyah = SURAH_AYAH_COUNTS[surah - 1];
  if (ayah < 1 || ayah > maxAyah) return null;

  let offset = 0;
  for (let i = 0; i < surah - 1; i += 1) {
    offset += SURAH_AYAH_COUNTS[i];
  }
  return offset + ayah;
}

export function fromGlobalAyahNumber(
  globalAyah: number
): { surah: number; ayah: number } | null {
  if (!Number.isInteger(globalAyah) || globalAyah < 1) return null;

  let remaining = globalAyah;
  for (let i = 0; i < SURAH_AYAH_COUNTS.length; i += 1) {
    const count = SURAH_AYAH_COUNTS[i];
    if (remaining <= count) {
      return { surah: i + 1, ayah: remaining };
    }
    remaining -= count;
  }
  return null;
}

function expandSurahRange(
  surah: number,
  startAyah: number,
  endAyah?: number
): number[] {
  const maxAyah = SURAH_AYAH_COUNTS[surah - 1];
  if (!maxAyah) return [];
  const end = Math.min(maxAyah, Math.max(startAyah, endAyah ?? startAyah));
  const cappedEnd = Math.min(end, startAyah + 14);
  const nums: number[] = [];
  for (let a = startAyah; a <= cappedEnd; a += 1) {
    const g = toGlobalAyahNumber(surah, a);
    if (g !== null) nums.push(g);
  }
  return nums;
}

export interface QuranTrackRef {
  surah: number;
  ayah: number;
  globalAyah: number;
}

export function parseQuranReferenceToTracks(
  reference?: string | null,
  itemKey?: string | null
): QuranTrackRef[] {
  if (itemKey === "morning:three-quls" || itemKey === "evening:three-quls") {
    const list: QuranTrackRef[] = [];
    for (const [surah, count] of [
      [112, 4],
      [113, 5],
      [114, 6],
    ] as const) {
      for (let ayah = 1; ayah <= count; ayah += 1) {
        const globalAyah = toGlobalAyahNumber(surah, ayah);
        if (globalAyah !== null) list.push({ surah, ayah, globalAyah });
      }
    }
    return list;
  }

  if (
    itemKey === "morning:ayat-al-kursi" ||
    itemKey === "evening:ayat-al-kursi"
  ) {
    const globalAyah = toGlobalAyahNumber(2, 255);
    return globalAyah ? [{ surah: 2, ayah: 255, globalAyah }] : [];
  }

  if (itemKey === "morning:hasbiyallah") {
    const globalAyah = toGlobalAyahNumber(9, 129);
    return globalAyah ? [{ surah: 9, ayah: 129, globalAyah }] : [];
  }

  if (!reference) return [];

  const matches = reference.matchAll(
    /\b(\d{1,3}):(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?\b/g
  );
  const result: QuranTrackRef[] = [];

  for (const match of matches) {
    const surah = Number.parseInt(match[1], 10);
    const startAyah = Number.parseInt(match[2], 10);
    const endAyah = match[3] ? Number.parseInt(match[3], 10) : startAyah;
    const expanded = expandSurahRange(surah, startAyah, endAyah);
    expanded.forEach((globalAyah, idx) => {
      result.push({
        surah,
        ayah: startAyah + idx,
        globalAyah,
      });
    });
  }

  return result;
}

export function buildQuranAudioUrl(
  reciterId: ReciterId,
  globalAyah: number
): string {
  const ref = fromGlobalAyahNumber(globalAyah);
  if (ref) {
    const folder = EVERYAYAH_RECITER_FOLDERS[reciterId] ?? "Alafasy_128kbps";
    const surahPad = String(ref.surah).padStart(3, "0");
    const ayahPad = String(ref.ayah).padStart(3, "0");
    return `https://everyayah.com/data/${folder}/${surahPad}${ayahPad}.mp3`;
  }
  return `https://cdn.islamic.network/quran/audio/128/${reciterId}/${globalAyah}.mp3`;
}

export function buildFallbackQuranCdnUrl(
  reciterId: ReciterId,
  globalAyah: number
): string {
  return `https://cdn.islamic.network/quran/audio/128/${reciterId}/${globalAyah}.mp3`;
}

export function buildTtsAudioUrl(arabicText: string): string {
  const cleaned = arabicText
    .replace(/[۝•]/g, "، ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1200);
  return `/api/audio/tts?text=${encodeURIComponent(cleaned)}`;
}

export interface ResolvedRecitation {
  kind: "quran" | "custom" | "tts";
  tracks: { url: string; label: string }[];
  reciterId: ReciterId;
}

export function isValidCustomAudioUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function resolveRecitationSource(opts: {
  sourceReference?: string | null;
  itemKey?: string | null;
  customAudioUrl?: string | null;
  reciterId?: ReciterId;
}): ResolvedRecitation {
  const reciterId = opts.reciterId ?? "ar.alafasy";

  if (isValidCustomAudioUrl(opts.customAudioUrl)) {
    return {
      kind: "custom",
      reciterId,
      tracks: [{ url: opts.customAudioUrl!.trim(), label: "Custom Audio" }],
    };
  }

  const quranRefs = parseQuranReferenceToTracks(
    opts.sourceReference,
    opts.itemKey
  );
  if (quranRefs.length > 0) {
    return {
      kind: "quran",
      reciterId,
      tracks: quranRefs.map((ref) => ({
        url: buildQuranAudioUrl(reciterId, ref.globalAyah),
        label: `${ref.surah}:${ref.ayah}`,
      })),
    };
  }

  return {
    kind: "tts",
    reciterId,
    tracks: [],
  };
}
