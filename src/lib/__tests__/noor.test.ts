import { describe, expect, it } from "vitest";
import {
  createSessionToken,
  verifySessionToken,
} from "@/lib/auth/session";
import {
  applyMinuteOffset,
  buildPrayerCacheKey,
  calculateNextPrayer,
  cleanAlAdhanTime,
  formatPrayerClock,
} from "@/lib/prayer/aladhan";
import {
  duaMatchesQuery,
  formatDuaForCopy,
  parseTagsInput,
} from "@/lib/utils/dua-helpers";
import {
  duaSchema,
  importBackupSchema,
  tasbihPresetSchema,
  userSettingsSchema,
} from "@/lib/validations/noor";
import { computeTasbihStats } from "@/lib/tasbih/stats";
import {
  localizeCategoryName,
  localizeDuaTitle,
  localizePrayerName,
  localizeSourceType,
  DUA_TITLE_BN_MAP,
  UI_TEXT,
} from "@/constants/i18n";
import {
  AUTHENTIC_SAMPLE_DUAS,
  DEFAULT_PRAYER_ADJUSTMENTS,
} from "@/constants/defaults";
import { getAdhkarItemsByRoutine } from "@/constants/adhkar";
import {
  computeAdhkarStats,
  computeRoutineProgress,
} from "@/lib/adhkar/streaks";
import {
  calculateDistanceToKaabaKm,
  calculateQiblaBearing,
  getCardinalDirection,
} from "@/lib/prayer/qibla";
import { isTargetWithinDispatchWindow } from "@/lib/push/dispatch-logic";
import {
  buildQuranAudioUrl,
  buildTtsAudioUrl,
  fromGlobalAyahNumber,
  parseQuranReferenceToTracks,
  resolveRecitationSource,
  toGlobalAyahNumber,
} from "@/lib/audio/recitations";
import { STARTER_PACKS, getStarterPackById } from "@/constants/starter-packs";
import type { AdhkarProgressRecord, Dua } from "@/types/database";

const SAMPLE_TIMINGS = {
  Fajr: "05:00",
  Sunrise: "06:18",
  Dhuhr: "11:50",
  Asr: "15:15",
  Maghrib: "17:12",
  Isha: "18:30",
};

describe("Prayer Times Engine", () => {
  it("strips timezone annotations from AlAdhan times", () => {
    expect(cleanAlAdhanTime("05:02 (+06)")).toBe("05:02");
    expect(cleanAlAdhanTime("17:45 (BST)")).toBe("17:45");
  });

  it("applies positive and negative minute offsets cleanly across midnight", () => {
    expect(applyMinuteOffset("00:05", -10)).toBe("23:55");
    expect(applyMinuteOffset("23:55", 10)).toBe("00:05");
    expect(applyMinuteOffset("12:00", 5)).toBe("12:05");
  });

  it("formats 12-hour and 24-hour clocks", () => {
    expect(formatPrayerClock("00:05", "12h")).toBe("12:05 AM");
    expect(formatPrayerClock("13:45", "12h")).toBe("1:45 PM");
    expect(formatPrayerClock("13:45", "24h")).toBe("13:45");
  });

  it("never treats Sunrise as the next obligatory prayer", () => {
    // 05:30 AM Asia/Dhaka == 23:30 UTC previous day
    const nowAfterFajrBeforeSunrise = new Date("2026-11-24T23:30:00Z"); // 05:30 +06
    const info = calculateNextPrayer(
      SAMPLE_TIMINGS,
      nowAfterFajrBeforeSunrise,
      "Asia/Dhaka"
    );
    expect(info.nextPrayer).toBe("Dhuhr");
    expect(info.isTomorrow).toBe(false);
    expect(info.statuses.Fajr).toBe("passed");
    expect(info.statuses.Sunrise).toBe("upcoming");
    expect(info.statuses.Dhuhr).toBe("next");
  });

  it("rolls over to tomorrow Fajr after Isha and across midnight", () => {
    // 22:00 +06 == 16:00 UTC
    const afterIsha = new Date("2026-11-25T16:00:00Z");
    const info = calculateNextPrayer(
      SAMPLE_TIMINGS,
      afterIsha,
      "Asia/Dhaka",
      "05:01"
    );
    expect(info.nextPrayer).toBe("Fajr");
    expect(info.nextPrayerTime).toBe("05:01");
    expect(info.isTomorrow).toBe(true);
    expect(info.secondsRemaining).toBe(7 * 3600 + 60);
    expect(info.countdownFormatted).toBe("07:01:00");
  });

  it("handles early morning before Fajr (after midnight)", () => {
    // 02:30 +06 == 20:30 UTC previous day
    const beforeFajr = new Date("2026-11-24T20:30:00Z");
    const info = calculateNextPrayer(
      SAMPLE_TIMINGS,
      beforeFajr,
      "Asia/Dhaka"
    );
    expect(info.nextPrayer).toBe("Fajr");
    expect(info.isTomorrow).toBe(false);
    expect(info.countdownFormatted).toBe("02:30:00");
  });

  it("produces distinct cache keys when location or calculation settings change", () => {
    const k1 = buildPrayerCacheKey({
      dateStr: "25-11-2026",
      latitude: 23.8103,
      longitude: 90.4125,
      method: 1,
      school: 1,
      highLat: 0,
      adjustments: DEFAULT_PRAYER_ADJUSTMENTS,
    });
    const k2 = buildPrayerCacheKey({
      dateStr: "25-11-2026",
      latitude: 23.8103,
      longitude: 90.4125,
      method: 3,
      school: 0,
      highLat: 0,
      adjustments: DEFAULT_PRAYER_ADJUSTMENTS,
    });
    expect(k1).not.toBe(k2);
  });
});

const SAMPLE_DUA_ID = "11111111-1111-4111-8111-111111111111";
const SAMPLE_USER_ID = "22222222-2222-4222-8222-222222222222";
const SAMPLE_CAT_ID = "33333333-3333-4333-8333-333333333333";

describe("Dua Helpers & Search", () => {
  const sampleDua: Dua = {
    id: SAMPLE_DUA_ID,
    user_id: SAMPLE_USER_ID,
    category_id: SAMPLE_CAT_ID,
    title: "Dua for Knowledge",
    arabic_text: "رَبِّ زِدْنِي عِلْمًا",
    bangla_pronunciation: "রাব্বি যিদনী ইলমা",
    bangla_meaning: "হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।",
    english_translation: "My Lord, increase me in knowledge.",
    source_type: "Quran",
    source_reference: "Surah Taha (20:114)",
    personal_notes: "Before study",
    tags: ["study", "quran"],
    is_favorite: true,
    is_sample: true,
    created_at: "2026-11-25T00:00:00Z",
    updated_at: "2026-11-25T00:00:00Z",
  };

  it("searches case-insensitively across English, Bangla, Arabic, and tags", () => {
    expect(duaMatchesQuery(sampleDua, "KNOWLEDGE")).toBe(true);
    expect(duaMatchesQuery(sampleDua, "রাব্বি")).toBe(true);
    expect(duaMatchesQuery(sampleDua, "জ্ঞান বৃদ্ধি")).toBe(true);
    expect(duaMatchesQuery(sampleDua, "زِدْنِي")).toBe(true);
    expect(duaMatchesQuery(sampleDua, "quran")).toBe(true);
    expect(duaMatchesQuery(sampleDua, "nonexistent")).toBe(false);
  });

  it("formats copy outputs cleanly", () => {
    expect(formatDuaForCopy(sampleDua, "arabic")).toBe("رَبِّ زِدْنِي عِلْمًا");
    const full = formatDuaForCopy(sampleDua, "complete");
    expect(full).toContain("Dua for Knowledge");
    expect(full).toContain("উচ্চারণ: রাব্বি যিদনী ইলমা");
    expect(full).toContain("Source (Quran): Surah Taha (20:114)");
  });

  it("parses comma-separated tags without duplicates", () => {
    expect(parseTagsInput("morning, Morning, sleep , ")).toEqual([
      "morning",
      "sleep",
    ]);
  });
});

describe("Validations & Tasbih Stats", () => {
  it("validates dua creation payloads", () => {
    const valid = duaSchema.safeParse({
      title: "Dua Before Sleeping",
      arabic_text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
      bangla_pronunciation: "বিসমিকা আল্লাহুম্মা আমূতু ওয়া আহ্ইয়া",
      bangla_meaning: "হে আল্লাহ! আপনারই নামে আমি মৃত্যুবরণ করি ও জীবিত হই।",
      category_id: "33333333-3333-4333-8333-333333333333",
      source_type: "Hadith",
    });
    expect(valid.success).toBe(true);

    const invalid = duaSchema.safeParse({
      title: "",
      arabic_text: "",
      bangla_pronunciation: "test",
      bangla_meaning: "test",
      category_id: "not-a-uuid",
    });
    expect(invalid.success).toBe(false);
  });

  it("rejects empty or invalid JSON backup imports", () => {
    expect(importBackupSchema.safeParse({ duas: [] }).success).toBe(false);
    expect(
      importBackupSchema.safeParse({
        version: 1,
        duas: [
          {
            title: "Test Dua",
            arabic_text: "رَبِّ زِدْنِي عِلْمًا",
            bangla_pronunciation: "রাব্বি যিদনী ইলমা",
            bangla_meaning: "হে আমার রব, আমার জ্ঞান বৃদ্ধি করুন।",
            source_type: "Quran",
          },
        ],
      }).success
    ).toBe(true);
  });

  it("validates Tasbih preset target bounds", () => {
    expect(
      tasbihPresetSchema.safeParse({
        title: "SubhanAllah",
        arabic_text: "سُبْحَانَ اللَّهِ",
        target_count: 33,
      }).success
    ).toBe(true);
    expect(
      tasbihPresetSchema.safeParse({
        title: "SubhanAllah",
        arabic_text: "سُبْحَانَ اللَّهِ",
        target_count: 0,
      }).success
    ).toBe(false);
  });

  it("computes today, weekly, and completed Tasbih stats", () => {
    const now = new Date("2026-11-25T10:00:00");
    const stats = computeTasbihStats(
      [
        {
          current_count: 33,
          is_completed: true,
          started_at: "2026-11-25T06:00:00",
          updated_at: "2026-11-25T06:05:00",
          completed_at: "2026-11-25T06:05:00",
        },
        {
          current_count: 100,
          is_completed: true,
          started_at: "2026-11-22T06:00:00",
          updated_at: "2026-11-22T06:10:00",
          completed_at: "2026-11-22T06:10:00",
        },
        {
          current_count: 50,
          is_completed: false,
          started_at: "2026-11-10T06:00:00",
          updated_at: "2026-11-10T06:10:00",
          completed_at: null,
        },
      ],
      now
    );

    expect(stats.todayCount).toBe(33);
    expect(stats.weeklyCount).toBe(133);
    expect(stats.completedSessionsCount).toBe(2);
    expect(stats.totalRecordedCount).toBe(183);
  });
});

describe("Session JWT Auth", () => {
  it("signs and verifies a user session token cleanly", async () => {
    const token = await createSessionToken({
      userId: "11111111-1111-4111-8111-111111111111",
      email: "reader@noor.app",
    });
    const verified = await verifySessionToken(token);
    expect(verified).toEqual({
      userId: "11111111-1111-4111-8111-111111111111",
      email: "reader@noor.app",
    });
  });

  it("rejects tampered tokens", async () => {
    const verified = await verifySessionToken("invalid.jwt.token");
    expect(verified).toBeNull();
  });
});

describe("Bilingual i18n (English / Bangla)", () => {
  it("localizes default categories, prayers, and source types to Bangla", () => {
    expect(localizeCategoryName("Morning & Evening", "bn")).toBe(
      "সকাল ও সন্ধ্যা"
    );
    expect(localizeCategoryName("Custom Tag", "bn")).toBe("Custom Tag");
    expect(localizePrayerName("Fajr", "bn")).toBe("ফজর");
    expect(localizePrayerName("Fajr", "en")).toBe("Fajr");
    expect(localizeSourceType("Quran", "bn")).toBe("কুরআন");
  });

  it("keeps top-level UI_TEXT dictionary keys aligned between English and Bangla", () => {
    expect(Object.keys(UI_TEXT.bn)).toEqual(Object.keys(UI_TEXT.en));
    expect(Object.keys(UI_TEXT.bn.nav)).toEqual(Object.keys(UI_TEXT.en.nav));
    expect(Object.keys(UI_TEXT.bn.dashboard)).toEqual(
      Object.keys(UI_TEXT.en.dashboard)
    );
    expect(Object.keys(UI_TEXT.bn.tasbih)).toEqual(
      Object.keys(UI_TEXT.en.tasbih)
    );
    expect(Object.keys(UI_TEXT.bn.prayer)).toEqual(
      Object.keys(UI_TEXT.en.prayer)
    );
  });

  it("validates user settings language preference", () => {
    expect(userSettingsSchema.safeParse({ language: "bn" }).success).toBe(true);
    expect(userSettingsSchema.safeParse({ language: "en" }).success).toBe(true);
    expect(userSettingsSchema.safeParse({ language: "fr" }).success).toBe(false);
  });

  it("keeps new adhkar, share, and settings i18n keys aligned between English and Bangla", () => {
    expect(Object.keys(UI_TEXT.bn.adhkar)).toEqual(Object.keys(UI_TEXT.en.adhkar));
    expect(Object.keys(UI_TEXT.bn.share)).toEqual(Object.keys(UI_TEXT.en.share));
    expect(Object.keys(UI_TEXT.bn.settings)).toEqual(Object.keys(UI_TEXT.en.settings));
  });
});

describe("Qibla Direction Finder", () => {
  it("computes accurate great-circle Qibla bearing for Dhaka, London, and New York", () => {
    const dhakaBearing = calculateQiblaBearing(23.8103, 90.4125);
    expect(dhakaBearing).toBeGreaterThan(275);
    expect(dhakaBearing).toBeLessThan(280);
    expect(getCardinalDirection(dhakaBearing, "en")).toBe("W");

    const londonBearing = calculateQiblaBearing(51.5074, -0.1278);
    expect(londonBearing).toBeGreaterThan(117);
    expect(londonBearing).toBeLessThan(121);

    const nycBearing = calculateQiblaBearing(40.7128, -74.006);
    expect(nycBearing).toBeGreaterThan(56);
    expect(nycBearing).toBeLessThan(61);
  });

  it("computes approximate distance to Kaaba in km", () => {
    const dhakaKm = calculateDistanceToKaabaKm(23.8103, 90.4125);
    expect(dhakaKm).toBeGreaterThan(5000);
    expect(dhakaKm).toBeLessThan(5300);
    expect(calculateDistanceToKaabaKm(21.422487, 39.826206)).toBe(0);
  });
});

describe("Adhkar Progress & Streaks", () => {
  it("computes routine progress and multi-day streaks accurately", () => {
    const morningItems = getAdhkarItemsByRoutine("morning");
    const makeDoneRows = (dateKey: string): AdhkarProgressRecord[] =>
      morningItems.map((item, idx) => ({
        id: `${dateKey}-${idx}`,
        user_id: SAMPLE_USER_ID,
        date_key: dateKey,
        routine: "morning",
        item_key: item.key,
        current_count: item.targetCount,
        target_count: item.targetCount,
        completed_at: `${dateKey}T06:00:00Z`,
        updated_at: `${dateKey}T06:00:00Z`,
      }));

    const rows = [
      ...makeDoneRows("2026-11-26"),
      ...makeDoneRows("2026-11-27"),
      ...makeDoneRows("2026-11-28"),
    ];

    const todayRows = rows.filter((r) => r.date_key === "2026-11-28");
    const morningSummary = computeRoutineProgress("morning", todayRows);
    expect(morningSummary.isComplete).toBe(true);
    expect(morningSummary.percent).toBe(100);

    const stats = computeAdhkarStats(rows, "2026-11-28");
    expect(stats.currentStreak).toBe(3);
    expect(stats.bestStreak).toBe(3);
    expect(stats.todayCompletedRoutines).toContain("morning");
  });
});

describe("Web Push Dispatch Window", () => {
  it("matches reminder window safely including midnight rollover", () => {
    expect(isTargetWithinDispatchWindow(300, 240, 180)).toBe(true);
    expect(isTargetWithinDispatchWindow(3600, 240, 180)).toBe(false);
    // 23:59:00 vs 00:00:30 wraps around midnight within 90s
    expect(isTargetWithinDispatchWindow(86340, 30, 180)).toBe(true);
  });
});

describe("Curated Arabic Audio Recitations", () => {
  it("computes accurate global Quran ayah numbers across boundaries", () => {
    expect(toGlobalAyahNumber(1, 1)).toBe(1);
    expect(toGlobalAyahNumber(2, 255)).toBe(262);
    expect(toGlobalAyahNumber(114, 6)).toBe(6236);
    expect(toGlobalAyahNumber(2, 287)).toBeNull();
    expect(toGlobalAyahNumber(115, 1)).toBeNull();
  });

  it("resolves single ayahs, ranges, and Three Quls into audio MP3 playlists", () => {
    const kursi = resolveRecitationSource({
      sourceReference: "Surah Al-Baqarah (2:255)",
      reciterId: "ar.alafasy",
    });
    expect(kursi.kind).toBe("quran");
    expect(kursi.tracks).toHaveLength(1);
    expect(kursi.tracks[0].url).toBe(buildQuranAudioUrl("ar.alafasy", 262));

    const travelRange = parseQuranReferenceToTracks("Surah Az-Zukhruf (43:13-14)");
    expect(travelRange).toHaveLength(2);
    expect(travelRange[0]).toMatchObject({ surah: 43, ayah: 13 });
    expect(travelRange[1]).toMatchObject({ surah: 43, ayah: 14 });

    const threeQuls = parseQuranReferenceToTracks(null, "morning:three-quls");
    expect(threeQuls).toHaveLength(15);

    const eveningKursi = resolveRecitationSource({
      sourceReference: "Al-Hakim 1/562",
      itemKey: "evening:ayat-al-kursi",
      reciterId: "ar.alafasy",
    });
    expect(eveningKursi.kind).toBe("quran");
    expect(eveningKursi.tracks[0].url).toBe(
      buildQuranAudioUrl("ar.alafasy", 262)
    );
    expect(fromGlobalAyahNumber(262)).toEqual({ surah: 2, ayah: 255 });
    expect(fromGlobalAyahNumber(6236)).toEqual({ surah: 114, ayah: 6 });

    const hadithFallback = resolveRecitationSource({
      sourceReference: "Sahih al-Bukhari 6324",
    });
    expect(hadithFallback.kind).toBe("tts");
    expect(buildTtsAudioUrl("سُبْحَانَ اللَّهِ")).toContain(
      "/api/audio/tts?text="
    );
  });

  it("prefers valid custom audio URLs over fallback rules", () => {
    const custom = resolveRecitationSource({
      sourceReference: "Sahih al-Bukhari 6324",
      customAudioUrl: "https://cdn.example.com/custom-dua.mp3",
    });
    expect(custom.kind).toBe("custom");
    expect(custom.tracks).toEqual([
      { url: "https://cdn.example.com/custom-dua.mp3", label: "Custom Audio" },
    ]);
  });
});

describe("Curated Starter Packs", () => {
  it("exposes authentic curated starter packs with complete fields", () => {
    expect(STARTER_PACKS.map((p) => p.id)).toEqual([
      "rabbana",
      "sunnah",
      "ramadan",
      "istikhara_guidance",
      "healing_relief",
      "rizq_barakah",
      "salah_masjid",
      "daily_life",
      "sleep_night",
      "travel_weather",
      "family_character",
      "hajj_protection",
      "evil_eye",
      "ruqyah",
    ]);
    const rabbana = getStarterPackById("rabbana");
    expect(rabbana?.duas.length).toBe(15);
    for (const pack of STARTER_PACKS) {
      expect(pack.duas.length).toBeGreaterThan(0);
      for (const dua of pack.duas) {
        expect(dua.title.length).toBeGreaterThan(0);
        expect(dua.arabic_text.length).toBeGreaterThan(0);
        expect(dua.bangla_pronunciation.length).toBeGreaterThan(0);
        expect(dua.bangla_meaning.length).toBeGreaterThan(0);
      }
    }
  });

  it("provides Bangla localization for every sample and starter-pack dua title", () => {
    expect(localizeDuaTitle("Dua Before Sleeping", "bn")).toBe(
      "ঘুমানোর আগে দোয়া"
    );
    expect(localizeDuaTitle("Dua Before Sleeping", "en")).toBe(
      "Dua Before Sleeping"
    );
    expect(localizeDuaTitle("My Custom Dua", "bn")).toBe("My Custom Dua");

    for (const sample of AUTHENTIC_SAMPLE_DUAS) {
      expect(DUA_TITLE_BN_MAP[sample.title]).toBeTruthy();
    }
    for (const pack of STARTER_PACKS) {
      for (const dua of pack.duas) {
        expect(DUA_TITLE_BN_MAP[dua.title]).toBeTruthy();
      }
    }
  });
});
