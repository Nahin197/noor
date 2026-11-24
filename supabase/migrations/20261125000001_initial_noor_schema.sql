-- Noor — Personal Dua Library, Digital Tasbih & Prayer Times Schema
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Shared updated_at trigger helper
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. Profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 2. Categories
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK (char_length(trim(name)) > 0),
  description TEXT,
  icon TEXT NOT NULL DEFAULT 'BookOpen',
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT categories_user_name_unique UNIQUE (user_id, name)
);

CREATE INDEX IF NOT EXISTS idx_categories_user_id ON public.categories(user_id);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own categories"
  ON public.categories FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own categories"
  ON public.categories FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own categories"
  ON public.categories FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own categories"
  ON public.categories FOR DELETE
  USING (auth.uid() = user_id);

CREATE TRIGGER set_categories_updated_at
  BEFORE UPDATE ON public.categories
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 3. Duas
CREATE TABLE IF NOT EXISTS public.duas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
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

ALTER TABLE public.duas ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own duas"
  ON public.duas FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own duas"
  ON public.duas FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own duas"
  ON public.duas FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own duas"
  ON public.duas FOR DELETE
  USING (auth.uid() = user_id);

CREATE TRIGGER set_duas_updated_at
  BEFORE UPDATE ON public.duas
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 4. Reading History
CREATE TABLE IF NOT EXISTS public.reading_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  dua_id UUID NOT NULL REFERENCES public.duas(id) ON DELETE CASCADE,
  last_read_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT reading_history_user_dua_unique UNIQUE (user_id, dua_id)
);

CREATE INDEX IF NOT EXISTS idx_reading_history_user_last_read
  ON public.reading_history(user_id, last_read_at DESC);

ALTER TABLE public.reading_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own reading history"
  ON public.reading_history FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own reading history"
  ON public.reading_history FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reading history"
  ON public.reading_history FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reading history"
  ON public.reading_history FOR DELETE
  USING (auth.uid() = user_id);

-- 5. User Settings
CREATE TABLE IF NOT EXISTS public.user_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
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

ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own settings"
  ON public.user_settings FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own settings"
  ON public.user_settings FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own settings"
  ON public.user_settings FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TRIGGER set_user_settings_updated_at
  BEFORE UPDATE ON public.user_settings
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 6. Tasbih Presets
CREATE TABLE IF NOT EXISTS public.tasbih_presets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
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

ALTER TABLE public.tasbih_presets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own tasbih presets"
  ON public.tasbih_presets FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own tasbih presets"
  ON public.tasbih_presets FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own tasbih presets"
  ON public.tasbih_presets FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own tasbih presets"
  ON public.tasbih_presets FOR DELETE
  USING (auth.uid() = user_id);

CREATE TRIGGER set_tasbih_presets_updated_at
  BEFORE UPDATE ON public.tasbih_presets
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 7. Tasbih Sessions
CREATE TABLE IF NOT EXISTS public.tasbih_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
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

ALTER TABLE public.tasbih_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own tasbih sessions"
  ON public.tasbih_sessions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own tasbih sessions"
  ON public.tasbih_sessions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own tasbih sessions"
  ON public.tasbih_sessions FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own tasbih sessions"
  ON public.tasbih_sessions FOR DELETE
  USING (auth.uid() = user_id);

CREATE TRIGGER set_tasbih_sessions_updated_at
  BEFORE UPDATE ON public.tasbih_sessions
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 8. Prayer Settings
CREATE TABLE IF NOT EXISTS public.prayer_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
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

ALTER TABLE public.prayer_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own prayer settings"
  ON public.prayer_settings FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own prayer settings"
  ON public.prayer_settings FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own prayer settings"
  ON public.prayer_settings FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TRIGGER set_prayer_settings_updated_at
  BEFORE UPDATE ON public.prayer_settings
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- New User Provisioning Function (Security Definer)
-- Automatically creates profile, default categories, user_settings, default tasbih presets, and prayer_settings
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (
    NEW.id,
    COALESCE(NULLIF(trim(NEW.raw_user_meta_data->>'display_name'), ''), split_part(NEW.email, '@', 1))
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.user_settings (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;

  INSERT INTO public.prayer_settings (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;

  INSERT INTO public.categories (user_id, name, description, icon, is_default)
  VALUES
    (NEW.id, 'Morning & Evening', 'Adhkar and supplications for dawn and dusk.', 'Sunrise', TRUE),
    (NEW.id, 'Salah', 'Duas recited before, during, and after daily prayers.', 'MoonStar', TRUE),
    (NEW.id, 'Protection', 'Seeking Allah''s refuge from harm, fear, and hardship.', 'Shield', TRUE),
    (NEW.id, 'Forgiveness', 'Istighfar and heartfelt repentance.', 'HeartHandshake', TRUE),
    (NEW.id, 'Gratitude', 'Praising and thanking Allah for His countless blessings.', 'Sparkles', TRUE),
    (NEW.id, 'Sleep', 'Peaceful supplications before sleeping and upon waking.', 'BedDouble', TRUE),
    (NEW.id, 'Study & Knowledge', 'Duas for beneficial knowledge, focus, and wisdom.', 'BookOpen', TRUE),
    (NEW.id, 'Travel', 'Supplications for safe journeys and returning home.', 'Compass', TRUE),
    (NEW.id, 'Daily Life', 'Duas for eating, entering home, and everyday moments.', 'Home', TRUE),
    (NEW.id, 'Personal Duas', 'Your own heartfelt personal prayers and notes.', 'Heart', TRUE)
  ON CONFLICT (user_id, name) DO NOTHING;

  INSERT INTO public.tasbih_presets (user_id, title, arabic_text, bangla_pronunciation, bangla_meaning, target_count, is_default)
  VALUES
    (NEW.id, 'SubhanAllah', 'سُبْحَانَ اللَّهِ', 'সুবহানাল্লাহ', 'আল্লাহ অতি পবিত্র ও মহান', 33, TRUE),
    (NEW.id, 'Alhamdulillah', 'الْحَمْدُ لِلَّهِ', 'আলহামদুলিল্লাহ', 'সকল প্রশংসা আল্লাহর জন্য', 33, TRUE),
    (NEW.id, 'Allahu Akbar', 'اللَّهُ أَكْبَرُ', 'আল্লাহু আকবার', 'আল্লাহ সর্বশ্রেষ্ঠ', 34, TRUE),
    (NEW.id, 'Astaghfirullah', 'أَسْتَغْفِرُ اللَّهَ', 'আস্তাগফিরুল্লাহ', 'আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি', 100, TRUE),
    (NEW.id, 'La ilaha illallah', 'لَا إِلَهَ إِلَّا اللَّهُ', 'লা ইলাহা ইল্লাল্লাহ', 'আল্লাহ ছাড়া কোনো সত্য উপাস্য নেই', 100, TRUE);

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
