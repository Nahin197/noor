import { z } from "zod";

export const sourceTypeSchema = z.enum(["Quran", "Hadith", "Other", "Personal"]);

export const duaSchema = z.object({
  title: z.string().trim().min(1, "Dua title is required").max(180, "Title is too long"),
  arabic_text: z.string().trim().min(1, "Arabic text is required"),
  bangla_pronunciation: z
    .string()
    .trim()
    .min(1, "Bangla pronunciation is required"),
  bangla_meaning: z.string().trim().min(1, "Bangla meaning is required"),
  english_translation: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((val) => (val && val.length > 0 ? val : null)),
  category_id: z.string().uuid("Please select a valid category"),
  source_type: sourceTypeSchema.default("Personal"),
  source_reference: z
    .string()
    .trim()
    .max(240)
    .optional()
    .nullable()
    .transform((val) => (val && val.length > 0 ? val : null)),
  personal_notes: z
    .string()
    .trim()
    .max(2000)
    .optional()
    .nullable()
    .transform((val) => (val && val.length > 0 ? val : null)),
  tags: z.array(z.string().trim().min(1).max(40)).max(15).default([]),
  is_favorite: z.boolean().default(false),
});

export type DuaInput = z.infer<typeof duaSchema>;

export const categorySchema = z.object({
  name: z.string().trim().min(1, "Category name is required").max(60, "Name is too long"),
  description: z
    .string()
    .trim()
    .max(220)
    .optional()
    .nullable()
    .transform((val) => (val && val.length > 0 ? val : null)),
  icon: z.string().trim().min(1).max(40).default("BookOpen"),
});

export type CategoryInput = z.infer<typeof categorySchema>;

export const userSettingsSchema = z.object({
  language: z.enum(["bn", "en"]).optional(),
  theme: z.enum(["light", "dark", "system"]).optional(),
  arabic_font: z.enum(["amiri", "noto-naskh"]).optional(),
  arabic_font_size: z.number().int().min(20).max(56).optional(),
  bangla_font_size: z.number().int().min(14).max(32).optional(),
  english_font_size: z.number().int().min(12).max(28).optional(),
  show_arabic: z.boolean().optional(),
  show_bangla_pronunciation: z.boolean().optional(),
  show_bangla_meaning: z.boolean().optional(),
  show_english_translation: z.boolean().optional(),
  reminder_enabled: z.boolean().optional(),
  reminder_time: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Time must be HH:MM")
    .optional(),
  reminder_message: z.string().trim().min(1).max(240).optional(),
  timezone: z.string().trim().min(1).max(80).optional(),
});

export const tasbihPresetSchema = z.object({
  title: z.string().trim().min(1, "Dhikr title is required").max(80),
  arabic_text: z.string().trim().min(1, "Arabic text is required").max(400),
  bangla_pronunciation: z.string().trim().max(400).default(""),
  bangla_meaning: z.string().trim().max(400).default(""),
  target_count: z.number().int().min(1, "Target must be at least 1").max(100000),
});

export type TasbihPresetInput = z.infer<typeof tasbihPresetSchema>;

export const prayerSettingsSchema = z.object({
  country: z.string().trim().min(1).max(80),
  city: z.string().trim().min(1).max(80),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  timezone: z.string().trim().min(1).max(80),
  calculation_method: z.number().int().min(0).max(23),
  asr_madhhab: z.union([z.literal(0), z.literal(1)]),
  high_latitude_method: z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
  ]),
  adjustments: z.object({
    Fajr: z.number().int().min(-60).max(60),
    Sunrise: z.number().int().min(-60).max(60),
    Dhuhr: z.number().int().min(-60).max(60),
    Asr: z.number().int().min(-60).max(60),
    Maghrib: z.number().int().min(-60).max(60),
    Isha: z.number().int().min(-60).max(60),
  }),
  clock_format: z.enum(["12h", "24h"]),
  notifications_enabled: z.boolean(),
  prayer_notifications: z.object({
    Fajr: z.boolean(),
    Dhuhr: z.boolean(),
    Asr: z.boolean(),
    Maghrib: z.boolean(),
    Isha: z.boolean(),
  }),
  notification_lead_minutes: z.number().int().min(0).max(60),
});

export const exportedDuaItemSchema = z.object({
  title: z.string().trim().min(1).max(180),
  arabic_text: z.string().trim().min(1),
  bangla_pronunciation: z.string().trim().min(1),
  bangla_meaning: z.string().trim().min(1),
  english_translation: z.string().nullable().optional(),
  category_name: z.string().trim().min(1).max(60).optional(),
  source_type: sourceTypeSchema.default("Personal"),
  source_reference: z.string().nullable().optional(),
  personal_notes: z.string().nullable().optional(),
  tags: z.array(z.string()).default([]),
  is_favorite: z.boolean().default(false),
});

export const importBackupSchema = z.object({
  version: z.number().optional(),
  exported_at: z.string().optional(),
  categories: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(60),
        description: z.string().nullable().optional(),
        icon: z.string().optional(),
      })
    )
    .optional(),
  duas: z.array(exportedDuaItemSchema).min(1, "Backup file contains no duas"),
});

export type ImportBackupPayload = z.infer<typeof importBackupSchema>;

export const adhkarRoutineSchema = z.enum(["morning", "evening", "after_salah"]);

export const adhkarUpdateSchema = z.object({
  date_key: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),
  routine: adhkarRoutineSchema,
  item_key: z.string().trim().min(1).max(120),
  action: z.enum(["increment", "decrement", "complete", "reset"]),
});

export const pushSubscriptionSchema = z.object({
  endpoint: z.string().url("Valid push endpoint URL is required"),
  keys: z.object({
    p256dh: z.string().trim().min(1),
    auth: z.string().trim().min(1),
  }),
});
