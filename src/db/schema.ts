import {
  boolean,
  doublePrecision,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  index,
} from "drizzle-orm/pg-core";
import type {
  PrayerAdjustments,
  PrayerNotificationPreferences,
  SourceType,
} from "@/types/database";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  password_hash: text("password_hash").notNull(),
  created_at: timestamp("created_at", { withTimezone: true, mode: "string" })
    .defaultNow()
    .notNull(),
  updated_at: timestamp("updated_at", { withTimezone: true, mode: "string" })
    .defaultNow()
    .notNull(),
});

export const passwordResetTokens = pgTable(
  "password_reset_tokens",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    token_hash: text("token_hash").notNull().unique(),
    expires_at: timestamp("expires_at", { withTimezone: true, mode: "string" })
      .notNull(),
    used_at: timestamp("used_at", { withTimezone: true, mode: "string" }),
    created_at: timestamp("created_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (t) => [index("idx_password_reset_user").on(t.user_id)]
);

export const profiles = pgTable("profiles", {
  id: uuid("id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  display_name: text("display_name"),
  avatar_url: text("avatar_url"),
  created_at: timestamp("created_at", { withTimezone: true, mode: "string" })
    .defaultNow()
    .notNull(),
  updated_at: timestamp("updated_at", { withTimezone: true, mode: "string" })
    .defaultNow()
    .notNull(),
});

export const categories = pgTable(
  "categories",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    description: text("description"),
    icon: text("icon").notNull().default("BookOpen"),
    is_default: boolean("is_default").notNull().default(false),
    created_at: timestamp("created_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    uniqueIndex("categories_user_name_unique").on(t.user_id, t.name),
    index("idx_categories_user_id").on(t.user_id),
  ]
);

export const duas = pgTable(
  "duas",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    category_id: uuid("category_id").references(() => categories.id, {
      onDelete: "restrict",
    }),
    title: text("title").notNull(),
    arabic_text: text("arabic_text").notNull(),
    bangla_pronunciation: text("bangla_pronunciation").notNull(),
    bangla_meaning: text("bangla_meaning").notNull(),
    english_translation: text("english_translation"),
    source_type: text("source_type")
      .$type<SourceType>()
      .notNull()
      .default("Personal"),
    source_reference: text("source_reference"),
    personal_notes: text("personal_notes"),
    tags: text("tags").array().notNull().default([]),
    is_favorite: boolean("is_favorite").notNull().default(false),
    is_sample: boolean("is_sample").notNull().default(false),
    created_at: timestamp("created_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    index("idx_duas_user_id").on(t.user_id),
    index("idx_duas_category_id").on(t.category_id),
    index("idx_duas_is_favorite").on(t.user_id, t.is_favorite),
    index("idx_duas_created_at").on(t.user_id, t.created_at),
  ]
);

export const readingHistory = pgTable(
  "reading_history",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    dua_id: uuid("dua_id")
      .notNull()
      .references(() => duas.id, { onDelete: "cascade" }),
    last_read_at: timestamp("last_read_at", {
      withTimezone: true,
      mode: "string",
    })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    uniqueIndex("reading_history_user_dua_unique").on(t.user_id, t.dua_id),
    index("idx_reading_history_user_last_read").on(t.user_id, t.last_read_at),
  ]
);

export const userSettings = pgTable("user_settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  user_id: uuid("user_id")
    .notNull()
    .unique()
    .references(() => users.id, { onDelete: "cascade" }),
  language: text("language").$type<"bn" | "en">().notNull().default("bn"),
  theme: text("theme").notNull().default("system"),
  arabic_font: text("arabic_font").notNull().default("amiri"),
  arabic_font_size: integer("arabic_font_size").notNull().default(32),
  bangla_font_size: integer("bangla_font_size").notNull().default(18),
  english_font_size: integer("english_font_size").notNull().default(16),
  show_arabic: boolean("show_arabic").notNull().default(true),
  show_bangla_pronunciation: boolean("show_bangla_pronunciation")
    .notNull()
    .default(true),
  show_bangla_meaning: boolean("show_bangla_meaning").notNull().default(true),
  show_english_translation: boolean("show_english_translation")
    .notNull()
    .default(true),
  reminder_enabled: boolean("reminder_enabled").notNull().default(false),
  reminder_time: text("reminder_time").notNull().default("06:30"),
  reminder_message: text("reminder_message")
    .notNull()
    .default("Time for your daily duas and remembrance of Allah."),
  timezone: text("timezone").notNull().default("Asia/Dhaka"),
  created_at: timestamp("created_at", { withTimezone: true, mode: "string" })
    .defaultNow()
    .notNull(),
  updated_at: timestamp("updated_at", { withTimezone: true, mode: "string" })
    .defaultNow()
    .notNull(),
});

export const tasbihPresets = pgTable(
  "tasbih_presets",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    arabic_text: text("arabic_text").notNull(),
    bangla_pronunciation: text("bangla_pronunciation").notNull().default(""),
    bangla_meaning: text("bangla_meaning").notNull().default(""),
    target_count: integer("target_count").notNull().default(33),
    is_default: boolean("is_default").notNull().default(false),
    created_at: timestamp("created_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (t) => [index("idx_tasbih_presets_user_id").on(t.user_id)]
);

export const tasbihSessions = pgTable(
  "tasbih_sessions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    preset_id: uuid("preset_id").references(() => tasbihPresets.id, {
      onDelete: "set null",
    }),
    dhikr_title: text("dhikr_title").notNull(),
    arabic_text: text("arabic_text").notNull(),
    target_count: integer("target_count").notNull(),
    current_count: integer("current_count").notNull().default(0),
    is_completed: boolean("is_completed").notNull().default(false),
    started_at: timestamp("started_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    completed_at: timestamp("completed_at", {
      withTimezone: true,
      mode: "string",
    }),
    updated_at: timestamp("updated_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    index("idx_tasbih_sessions_user_updated").on(t.user_id, t.updated_at),
    index("idx_tasbih_sessions_user_completed").on(
      t.user_id,
      t.is_completed,
      t.completed_at
    ),
  ]
);

export const prayerSettings = pgTable("prayer_settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  user_id: uuid("user_id")
    .notNull()
    .unique()
    .references(() => users.id, { onDelete: "cascade" }),
  country: text("country").notNull().default("Bangladesh"),
  city: text("city").notNull().default("Dhaka"),
  latitude: doublePrecision("latitude").notNull().default(23.8103),
  longitude: doublePrecision("longitude").notNull().default(90.4125),
  timezone: text("timezone").notNull().default("Asia/Dhaka"),
  calculation_method: integer("calculation_method").notNull().default(1),
  asr_madhhab: integer("asr_madhhab").$type<0 | 1>().notNull().default(1),
  high_latitude_method: integer("high_latitude_method")
    .$type<0 | 1 | 2 | 3>()
    .notNull()
    .default(0),
  adjustments: jsonb("adjustments")
    .$type<PrayerAdjustments>()
    .notNull()
    .default({
      Fajr: 0,
      Sunrise: 0,
      Dhuhr: 0,
      Asr: 0,
      Maghrib: 0,
      Isha: 0,
    }),
  clock_format: text("clock_format")
    .$type<"12h" | "24h">()
    .notNull()
    .default("12h"),
  notifications_enabled: boolean("notifications_enabled")
    .notNull()
    .default(false),
  prayer_notifications: jsonb("prayer_notifications")
    .$type<PrayerNotificationPreferences>()
    .notNull()
    .default({
      Fajr: true,
      Dhuhr: true,
      Asr: true,
      Maghrib: true,
      Isha: true,
    }),
  notification_lead_minutes: integer("notification_lead_minutes")
    .notNull()
    .default(10),
  created_at: timestamp("created_at", { withTimezone: true, mode: "string" })
    .defaultNow()
    .notNull(),
  updated_at: timestamp("updated_at", { withTimezone: true, mode: "string" })
    .defaultNow()
    .notNull(),
});

export const adhkarProgress = pgTable(
  "adhkar_progress",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    date_key: text("date_key").notNull(),
    routine: text("routine")
      .$type<"morning" | "evening" | "after_salah">()
      .notNull(),
    item_key: text("item_key").notNull(),
    current_count: integer("current_count").notNull().default(0),
    target_count: integer("target_count").notNull(),
    completed_at: timestamp("completed_at", {
      withTimezone: true,
      mode: "string",
    }),
    updated_at: timestamp("updated_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    uniqueIndex("adhkar_progress_user_date_item_unique").on(
      t.user_id,
      t.date_key,
      t.item_key
    ),
    index("idx_adhkar_progress_user_date").on(t.user_id, t.date_key),
  ]
);

export const pushSubscriptions = pgTable(
  "push_subscriptions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    endpoint: text("endpoint").notNull(),
    p256dh: text("p256dh").notNull(),
    auth: text("auth").notNull(),
    user_agent: text("user_agent"),
    created_at: timestamp("created_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    uniqueIndex("push_subscriptions_endpoint_unique").on(t.endpoint),
    index("idx_push_subscriptions_user_id").on(t.user_id),
  ]
);

export const notificationDispatchLogs = pgTable(
  "notification_dispatch_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    dispatch_key: text("dispatch_key").notNull(),
    sent_at: timestamp("sent_at", { withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    uniqueIndex("notification_dispatch_user_key_unique").on(
      t.user_id,
      t.dispatch_key
    ),
  ]
);
