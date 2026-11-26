-- Add per-user UI language preference to user_settings
ALTER TABLE public.user_settings
  ADD COLUMN IF NOT EXISTS language TEXT NOT NULL DEFAULT 'bn'
  CHECK (language IN ('bn', 'en'));
