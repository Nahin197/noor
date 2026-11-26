-- Noor — Personal Dua Library, Digital Tasbih & Prayer Times (Neon PostgreSQL Schema)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Shared updated_at trigger helper
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. Users (Authentication)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 2. Password Reset Tokens
CREATE TABLE IF NOT EXISTS public.password_reset_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ NOT NULL,
  used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_password_reset_user ON public.password_reset_tokens(user_id);

-- 3. Profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 4. Categories
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK (char_length(trim(name)) > 0),
  description TEXT,
  icon TEXT NOT NULL DEFAULT 'BookOpen',
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT categories_user_name_unique UNIQUE (user_id, name)
);

CREATE INDEX IF NOT EXISTS idx_categories_user_id ON public.categories(user_id);

CREATE TRIGGER set_categories_updated_at
  BEFORE UPDATE ON public.categories
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 5. Duas
CREATE TABLE IF NOT EXISTS public.duas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  category_id UUID REFERENCES public.categories(id) ON DELETE RESTRICT,
  title TEXT NOT NULL CHECK (char_length(trim(title)) > 0),
  arabic_text TEXT NOT NULL CHECK (char_length(trim(arabic_text)) > 0),
  bangla_pronunciation TEXT NOT NULL CHECK (char_length(trim(bangla_pronunciation)) > 0),
  bangla_meaning TEXT NOT NULL CHECK (char_length(trim(bangla_meaning)) > 0),
  english_translation TEXT,
  source_type TEXT NOT NULL DEFAULT 'Personal' CHECK (source_type IN ('Quran', 'Hadith', 'Other', 'Personal')),
  source_reference TEXT,
  personal_notes TEXT,
  tags TEXT[] NOT NULL DEFAULT '{}',
  is_favorite BOOLEAN NOT NULL DEFAULT FALSE,
  is_sample BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_duas_user_id ON public.duas(user_id);
CREATE INDEX IF NOT EXISTS idx_duas_category_id ON public.duas(category_id);
CREATE INDEX IF NOT EXISTS idx_duas_is_favorite ON public.duas(user_id, is_favorite);
CREATE INDEX IF NOT EXISTS idx_duas_created_at ON public.duas(user_id, created_at DESC);

CREATE TRIGGER set_duas_updated_at
  BEFORE UPDATE ON public.duas
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 6. Reading History
CREATE TABLE IF NOT EXISTS public.reading_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  dua_id UUID NOT NULL REFERENCES public.duas(id) ON DELETE CASCADE,
  last_read_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT reading_history_user_dua_unique UNIQUE (user_id, dua_id)
);

CREATE INDEX IF NOT EXISTS idx_reading_history_user_last_read
  ON public.reading_history(user_id, last_read_at DESC);

-- 7. User Settings
CREATE TABLE IF NOT EXISTS public.user_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES public.users(id) ON DELETE CASCADE,
  language TEXT NOT NULL DEFAULT 'bn' CHECK (language IN ('bn', 'en')),
  theme TEXT NOT NULL DEFAULT 'system' CHECK (theme IN ('light', 'dark', 'system')),
  arabic_font TEXT NOT NULL DEFAULT 'amiri' CHECK (arabic_font IN ('amiri', 'noto-naskh')),
  arabic_font_size INTEGER NOT NULL DEFAULT 32 CHECK (arabic_font_size BETWEEN 20 AND 56),
  bangla_font_size INTEGER NOT NULL DEFAULT 18 CHECK (bangla_font_size BETWEEN 14 AND 32),
  english_font_size INTEGER NOT NULL DEFAULT 16 CHECK (english_font_size BETWEEN 12 AND 28),
  show_arabic BOOLEAN NOT NULL DEFAULT TRUE,
  show_bangla_pronunciation BOOLEAN NOT NULL DEFAULT TRUE,
  show_bangla_meaning BOOLEAN NOT NULL DEFAULT TRUE,
  show_english_translation BOOLEAN NOT NULL DEFAULT TRUE,
  reminder_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  reminder_time TEXT NOT NULL DEFAULT '06:30',
  reminder_message TEXT NOT NULL DEFAULT 'Time for your daily duas and remembrance of Allah.',
  timezone TEXT NOT NULL DEFAULT 'Asia/Dhaka',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_user_settings_updated_at
  BEFORE UPDATE ON public.user_settings
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 8. Tasbih Presets
CREATE TABLE IF NOT EXISTS public.tasbih_presets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL CHECK (char_length(trim(title)) > 0),
  arabic_text TEXT NOT NULL CHECK (char_length(trim(arabic_text)) > 0),
  bangla_pronunciation TEXT NOT NULL DEFAULT '',
  bangla_meaning TEXT NOT NULL DEFAULT '',
  target_count INTEGER NOT NULL DEFAULT 33 CHECK (target_count BETWEEN 1 AND 100000),
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tasbih_presets_user_id ON public.tasbih_presets(user_id);

CREATE TRIGGER set_tasbih_presets_updated_at
  BEFORE UPDATE ON public.tasbih_presets
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 9. Tasbih Sessions
CREATE TABLE IF NOT EXISTS public.tasbih_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  preset_id UUID REFERENCES public.tasbih_presets(id) ON DELETE SET NULL,
  dhikr_title TEXT NOT NULL,
  arabic_text TEXT NOT NULL,
  target_count INTEGER NOT NULL CHECK (target_count BETWEEN 1 AND 100000),
  current_count INTEGER NOT NULL DEFAULT 0 CHECK (current_count >= 0),
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tasbih_sessions_user_updated
  ON public.tasbih_sessions(user_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_tasbih_sessions_user_completed
  ON public.tasbih_sessions(user_id, is_completed, completed_at DESC);

CREATE TRIGGER set_tasbih_sessions_updated_at
  BEFORE UPDATE ON public.tasbih_sessions
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 10. Prayer Settings
CREATE TABLE IF NOT EXISTS public.prayer_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES public.users(id) ON DELETE CASCADE,
  country TEXT NOT NULL DEFAULT 'Bangladesh',
  city TEXT NOT NULL DEFAULT 'Dhaka',
  latitude DOUBLE PRECISION NOT NULL DEFAULT 23.8103,
  longitude DOUBLE PRECISION NOT NULL DEFAULT 90.4125,
  timezone TEXT NOT NULL DEFAULT 'Asia/Dhaka',
  calculation_method INTEGER NOT NULL DEFAULT 1,
  asr_madhhab INTEGER NOT NULL DEFAULT 1 CHECK (asr_madhhab IN (0, 1)),
  high_latitude_method INTEGER NOT NULL DEFAULT 0 CHECK (high_latitude_method IN (0, 1, 2, 3)),
  adjustments JSONB NOT NULL DEFAULT '{"Fajr":0,"Sunrise":0,"Dhuhr":0,"Asr":0,"Maghrib":0,"Isha":0}'::jsonb,
  clock_format TEXT NOT NULL DEFAULT '12h' CHECK (clock_format IN ('12h', '24h')),
  notifications_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  prayer_notifications JSONB NOT NULL DEFAULT '{"Fajr":true,"Dhuhr":true,"Asr":true,"Maghrib":true,"Isha":true}'::jsonb,
  notification_lead_minutes INTEGER NOT NULL DEFAULT 10 CHECK (notification_lead_minutes BETWEEN 0 AND 60),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_prayer_settings_updated_at
  BEFORE UPDATE ON public.prayer_settings
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
