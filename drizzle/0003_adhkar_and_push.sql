-- Adhkar daily progress tracking & Web Push (VAPID) notification tables

CREATE TABLE IF NOT EXISTS adhkar_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date_key text NOT NULL,
  routine text NOT NULL CHECK (routine IN ('morning', 'evening', 'after_salah')),
  item_key text NOT NULL,
  current_count integer NOT NULL DEFAULT 0 CHECK (current_count >= 0),
  target_count integer NOT NULL CHECK (target_count > 0),
  completed_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS adhkar_progress_user_date_item_unique
  ON adhkar_progress(user_id, date_key, item_key);
CREATE INDEX IF NOT EXISTS idx_adhkar_progress_user_date
  ON adhkar_progress(user_id, date_key);

CREATE TABLE IF NOT EXISTS push_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  endpoint text NOT NULL,
  p256dh text NOT NULL,
  auth text NOT NULL,
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS push_subscriptions_endpoint_unique
  ON push_subscriptions(endpoint);
CREATE INDEX IF NOT EXISTS idx_push_subscriptions_user_id
  ON push_subscriptions(user_id);

CREATE TABLE IF NOT EXISTS notification_dispatch_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  dispatch_key text NOT NULL,
  sent_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS notification_dispatch_user_key_unique
  ON notification_dispatch_logs(user_id, dispatch_key);
