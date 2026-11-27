export type SourceType = "Quran" | "Hadith" | "Other" | "Personal";

export type ThemePreference = "light" | "dark" | "system";
export type ArabicFontPreference = "amiri" | "noto-naskh";
export type ClockFormat = "12h" | "24h";

export interface Profile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  icon: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export interface Dua {
  id: string;
  user_id: string;
  category_id: string | null;
  title: string;
  arabic_text: string;
  bangla_pronunciation: string;
  bangla_meaning: string;
  english_translation: string | null;
  source_type: SourceType;
  source_reference: string | null;
  personal_notes: string | null;
  tags: string[];
  is_favorite: boolean;
  is_sample: boolean;
  created_at: string;
  updated_at: string;
  category?: Category | null;
}

export interface ReadingHistoryItem {
  id: string;
  user_id: string;
  dua_id: string;
  last_read_at: string;
  dua?: Dua | null;
}

export interface UserSettings {
  id: string;
  user_id: string;
  language: "bn" | "en";
  theme: ThemePreference;
  arabic_font: ArabicFontPreference;
  arabic_font_size: number;
  bangla_font_size: number;
  english_font_size: number;
  show_arabic: boolean;
  show_bangla_pronunciation: boolean;
  show_bangla_meaning: boolean;
  show_english_translation: boolean;
  reminder_enabled: boolean;
  reminder_time: string;
  reminder_message: string;
  timezone: string;
  created_at: string;
  updated_at: string;
}

export interface TasbihPreset {
  id: string;
  user_id: string;
  title: string;
  arabic_text: string;
  bangla_pronunciation: string;
  bangla_meaning: string;
  target_count: number;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export interface TasbihSession {
  id: string;
  user_id: string;
  preset_id: string | null;
  dhikr_title: string;
  arabic_text: string;
  target_count: number;
  current_count: number;
  is_completed: boolean;
  started_at: string;
  completed_at: string | null;
  updated_at: string;
}

export type PrayerName = "Fajr" | "Sunrise" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";
export type ObligatoryPrayerName = "Fajr" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";

export interface PrayerAdjustments {
  Fajr: number;
  Sunrise: number;
  Dhuhr: number;
  Asr: number;
  Maghrib: number;
  Isha: number;
}

export interface PrayerNotificationPreferences {
  Fajr: boolean;
  Dhuhr: boolean;
  Asr: boolean;
  Maghrib: boolean;
  Isha: boolean;
}

export interface PrayerSettings {
  id: string;
  user_id: string;
  country: string;
  city: string;
  latitude: number;
  longitude: number;
  timezone: string;
  calculation_method: number;
  asr_madhhab: 0 | 1; // 0 = Shafi'i, 1 = Hanafi
  high_latitude_method: 0 | 1 | 2 | 3;
  adjustments: PrayerAdjustments;
  clock_format: ClockFormat;
  notifications_enabled: boolean;
  prayer_notifications: PrayerNotificationPreferences;
  notification_lead_minutes: number;
  created_at: string;
  updated_at: string;
}

export type AdhkarRoutine = "morning" | "evening" | "after_salah";

export interface AdhkarProgressRecord {
  id: string;
  user_id: string;
  date_key: string;
  routine: AdhkarRoutine;
  item_key: string;
  current_count: number;
  target_count: number;
  completed_at: string | null;
  updated_at: string;
}

export interface PushSubscriptionRecord {
  id: string;
  user_id: string;
  endpoint: string;
  p256dh: string;
  auth: string;
  user_agent: string | null;
  created_at: string;
  updated_at: string;
}
