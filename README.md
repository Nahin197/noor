# Noor — Personal Dua Library

**Noor** is a peaceful, private, full-stack Islamic Dua library, Digital Tasbih counter, and Daily Prayer Times web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Drizzle ORM**, and **Neon PostgreSQL**.

## Features

- **Personal Dua Library**: Save, edit, organize, search, and read duas with Original Arabic (RTL with Harakat), Bangla Pronunciation, Bangla Meaning, optional English Translation, Source & Reference, Tags, and Personal Notes.
- **Distraction-Free Dua Reading**: Adjustable Arabic (`Amiri` / `Noto Naskh Arabic`), Bangla (`Noto Sans Bengali`), and English font sizes, section visibility toggles, one-click Copy (Arabic, Bangla Pronunciation, Bangla Meaning, or Complete Dua), optional Arabic browser TTS, and automatic Reading History tracking when a dua is opened.
- **Categories, Favorites & Recently Read**: 10 default Islamic categories plus custom category CRUD with safe dua reassignment before deletion, Favorites filtering, and Recently Read history.
- **Digital Tasbih & Dhikr Counter**: Interactive circular counter with progress ring, 5 default presets (`SubhanAllah`, `Alhamdulillah`, `Allahu Akbar`, `Astaghfirullah`, `La ilaha illallah`), custom presets, customizable targets, Undo, confirmation-protected Reset, optional vibration feedback, session persistence in Neon PostgreSQL, and daily/weekly statistics.
- **Daily Prayer Times**: Live AlAdhan Prayer Times API integration with 1-second next-prayer countdown (excluding Sunrise from the five obligatory prayers, with automatic midnight/post-Isha rollover), Hijri date, browser geolocation or manual city/country selection (defaults to Dhaka, Bangladesh / `Asia/Dhaka`), calculation method & Asr madhhab (`Shafi'i` / `Hanafi`) settings, manual minute offsets, 12h/24h toggle, and Monthly Prayer Calendar.
- **Security & Data Portability**: Encrypted HTTP-only JWT sessions (`jose`), `bcryptjs` password hashing, server-side user-ownership enforcement on every route & query, and Zod-validated JSON Backup Export & Import.

---

## Tech Stack

- **Frontend**: Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide React, Zod
- **Backend & Database**: Next.js API Routes + Server Components, Drizzle ORM, Neon Serverless PostgreSQL (`@neondatabase/serverless`)
- **Authentication**: Signed HTTP-only JWT session cookies (`jose`) + `bcryptjs`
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

### 2. Create a Neon PostgreSQL Database

1. Create a free project at [neon.tech](https://neon.tech).
2. Copy your **Connection String** (e.g., `postgresql://neondb_owner:...@ep-....aws.neon.tech/neondb?sslmode=require`).

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

```env
DATABASE_URL=postgresql://neondb_owner:your_password@ep-your-endpoint.region.aws.neon.tech/neondb?sslmode=require
AUTH_SECRET=replace-with-a-strong-random-32-char-secret
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Optional: Resend API key for sending password reset emails in production
# RESEND_API_KEY=re_xxxxxxxxx
# EMAIL_FROM=Noor <noreply@yourdomain.com>
```

> **Security**: Never commit `.env.local` or share `DATABASE_URL` / `AUTH_SECRET`.

### 4. Apply the Database Schema to Neon

You have two options:

- **Option A (Neon SQL Editor)**: Open your Neon project's **SQL Editor**, paste [`drizzle/0001_initial_neon_schema.sql`](./drizzle/0001_initial_neon_schema.sql), and click **Run**.
- **Option B (Drizzle Kit CLI)**:
  ```bash
  npx drizzle-kit push
  ```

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
3. Add the environment variables (`DATABASE_URL`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`, and optionally `RESEND_API_KEY` / `EMAIL_FROM`) in **Vercel Project Settings → Environment Variables**.
4. Deploy!

---

## Notification Limitations & Future Enhancements

- **Browser Notifications**: Daily Dua reminders and Prayer Time reminders use the browser `Notification` API and fire while Noor is open in a browser tab. Notifications will not fire when the browser is completely closed. Supporting closed-browser delivery is planned as a future enhancement using Web Push (`VAPID`) + Service Workers and a scheduled server dispatcher.
