# Noor — Personal Dua Library

**Noor** is a peaceful, private, full-stack Islamic Dua library, Digital Tasbih counter, and Daily Prayer Times web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase**.

## Features

- **Personal Dua Library**: Save, edit, organize, search, and read duas with Original Arabic (RTL with Harakat), Bangla Pronunciation, Bangla Meaning, optional English Translation, Source & Reference, Tags, and Personal Notes.
- **Distraction-Free Dua Reading**: Adjustable Arabic (`Amiri` / `Noto Naskh Arabic`), Bangla (`Noto Sans Bengali`), and English font sizes, section visibility toggles, one-click Copy (Arabic, Bangla Pronunciation, Bangla Meaning, or Complete Dua), optional Arabic browser TTS, and automatic Reading History tracking when a dua is opened.
- **Categories, Favorites & Recently Read**: 10 default Islamic categories plus custom category CRUD with safe dua reassignment before deletion, Favorites filtering, and Recently Read history.
- **Digital Tasbih & Dhikr Counter**: Interactive circular counter with progress ring, 5 default presets (`SubhanAllah`, `Alhamdulillah`, `Allahu Akbar`, `Astaghfirullah`, `La ilaha illallah`), custom presets, customizable targets, Undo, confirmation-protected Reset, optional vibration feedback, session persistence in Supabase, and daily/weekly statistics.
- **Daily Prayer Times**: Live AlAdhan Prayer Times API integration with 1-second next-prayer countdown (excluding Sunrise from the five obligatory prayers, with automatic midnight/post-Isha rollover), Hijri date, browser geolocation or manual city/country selection (defaults to Dhaka, Bangladesh / `Asia/Dhaka`), calculation method & Asr madhhab (`Shafi'i` / `Hanafi`) settings, manual minute offsets, 12h/24h toggle, and Monthly Prayer Calendar.
- **Security & Data Portability**: Supabase Authentication (Sign up, Login, Forgot/Reset Password), Row Level Security (RLS) on every user-owned table, and Zod-validated JSON Backup Export & Import.

---

## Tech Stack

- **Frontend**: Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide React, Zod
- **Backend**: Supabase (PostgreSQL, Auth, Row Level Security)
- **Prayer API**: [AlAdhan Prayer Times API](https://aladhan.com/prayer-times-api)
- **Testing**: Vitest

---

## Local Development Setup

### 1. Clone & Install

```bash
git clone https://github.com/Nahin197/noor.git
cd noor
npm install
```

### 2. Create a Supabase Project & Apply Migrations

1. Create a new project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase Dashboard.
3. Run the migration script in [`supabase/migrations/20261125000001_initial_noor_schema.sql`](./supabase/migrations/20261125000001_initial_noor_schema.sql).
   - This creates `profiles`, `categories`, `duas`, `reading_history`, `user_settings`, `tasbih_presets`, `tasbih_sessions`, and `prayer_settings` with strict RLS policies and the `handle_new_user()` trigger.
4. *(Optional)* Run [`supabase/seed.sql`](./supabase/seed.sql) if you want the SQL helper `seed_sample_duas_for_user(uuid)`. Users can also load/remove the 4 authentic sample duas directly inside the **My Duas** UI.

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
# Optional: only needed on the server for self-service account deletion
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Security**: Never commit `.env.local` or expose `SUPABASE_SERVICE_ROLE_KEY` to the browser.

### 4. Configure Supabase Authentication URLs

In **Supabase Dashboard → Authentication → URL Configuration**:
- Set **Site URL** to `http://localhost:3000` (and your Vercel URL in production).
- Add **Redirect URLs**:
  - `http://localhost:3000/auth/callback`
  - `https://your-production-domain.vercel.app/auth/callback`

### 5. Run Locally & Test

```bash
npm run dev
```

Run tests, linting, and production build verification:

```bash
npm test
npm run lint
npm run build
```

---

## Deployment to Vercel

1. Push the repository to GitHub (`https://github.com/Nahin197/noor.git`).
2. Import the repository in [Vercel](https://vercel.com).
3. Add the environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`, and optionally `SUPABASE_SERVICE_ROLE_KEY`) in **Vercel Project Settings → Environment Variables**.
4. Deploy and update your **Supabase Authentication → Redirect URLs** to include `https://<your-vercel-domain>/auth/callback`.

---

## Notification Limitations & Future Enhancements

- **Browser Notifications**: Daily Dua reminders and Prayer Time reminders use the browser `Notification` API and fire while Noor is open in a browser tab. Notifications will not fire when the browser is completely closed. Supporting closed-browser delivery is planned as a future enhancement using Web Push (`VAPID`) + Service Workers and a scheduled server dispatcher.
