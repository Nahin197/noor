<div align="center">
  <img src="./src/app/icon.svg" alt="Noor Logo" width="72" height="72" />
  <h1>Noor Personal Dua Library</h1>
  <p>
    <strong>নূর — আপনার ব্যক্তিগত ইসলামি দোয়া লাইব্রেরি, ডিজিটাল তাসবিহ এবং দৈনিক নামাজের সময়সূচি</strong>
  </p>
  <p>
    A peaceful, private, bilingual (<strong>বাংলা / English</strong>) full-stack Islamic web application built with Next.js App Router, Drizzle ORM, and Neon PostgreSQL.
  </p>
  <p>
    <a href="https://noor197.vercel.app"><strong>Live Demo</strong></a> •
    <a href="#visual-showcase"><strong>Screenshots</strong></a> •
    <a href="#features"><strong>Features</strong></a> •
    <a href="#local-development-setup"><strong>Setup Guide</strong></a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/Next.js-16-123D32?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/TypeScript-5-123D32?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-123D32?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Neon-PostgreSQL-123D32?style=flat-square&logo=postgresql&logoColor=white" alt="Neon PostgreSQL" />
    <img src="https://img.shields.io/badge/Drizzle_ORM-Serverless-C6A76A?style=flat-square" alt="Drizzle ORM" />
    <img src="https://img.shields.io/badge/Vitest-19_Passing-2A6A58?style=flat-square" alt="Vitest" />
  </p>
</div>

---

## Visual Showcase

### Home Dashboard & Overview
> Personalized greeting, live database stats, next prayer countdown, continue reading, 10 default categories, recently added duas, and favorites.

| Dashboard — Prayer Countdown & Continue Reading | Dashboard — Categories, Recent Duas & Favorites |
| :---: | :---: |
| <img src="./docs/screenshots/home-dashboard.png" alt="Noor Home Dashboard Top" width="100%" /> | <img src="./docs/screenshots/home-categories-recent.png" alt="Noor Home Dashboard Categories and Recent Duas" width="100%" /> |

### Dua Library, Categories, Favorites & History
| My Duas (Search, Filter & CRUD) | Categories Management |
| :---: | :---: |
| <img src="./docs/screenshots/my-duas.png" alt="My Duas Page" width="100%" /> | <img src="./docs/screenshots/categories.png" alt="Categories Page" width="100%" /> |
| **Favorites** | **Recently Read** |
| <img src="./docs/screenshots/favorites.png" alt="Favorites Page" width="100%" /> | <img src="./docs/screenshots/recently-read.png" alt="Recently Read Page" width="100%" /> |

### Digital Tasbih, Daily Prayer Times & Settings
| Digital Tasbih Counter | Daily Prayer Times (Dhaka & Global) |
| :---: | :---: |
| <img src="./docs/screenshots/digital-tasbih.png" alt="Digital Tasbih Counter" width="100%" /> | <img src="./docs/screenshots/prayer-times.png" alt="Daily Prayer Times" width="100%" /> |

<details>
  <summary><strong>View Settings Screenshot (Appearance, Reading Preferences & Reminders)</strong></summary>
  <br />
  <img src="./docs/screenshots/settings.png" alt="Noor Settings Page" width="100%" />
</details>

---

## Features

- **Personal Dua Library & One-Click Starter Packs**: Save, edit, organize, search, and read duas with Original Arabic (`dir="rtl"` with Harakat), Bangla Pronunciation, Bangla Meaning, optional English Translation, Source & Reference, Tags, Personal Notes, plus 7 one-click **Starter Packs** (*15 Quranic Rabbana Duas*, *Prophetic Sunnah Essentials*, *Ramadan & Laylatul Qadr*, *Istikhara, Clarity & Study*, *Healing, Shifa & Tranquility*, *Halal Rizq, Gratitude & Barakah*, and *Salah, Adhan & Masjid Duas*).
- **Real Arabic Audio Recitation**: Studio Quranic MP3 recitations (Mishary Rashid Alafasy, Mahmoud Khalil Al-Husary, Abdul Basit Murattal) with offline audio caching and automatic device-voice TTS fallback for custom or Hadith duas.
- **PWA Installability & Offline Sanctuary**: Web App Manifest (`manifest.webmanifest`), home-screen install support, Service Worker asset/page caching, offline library sync (`/offline`), and queued Adhkar/Tasbih progress that auto-syncs when back online.
- **Morning / Evening Adhkar Mode & Daily Checklist**: Curated Morning, Evening, and After-Salah routines with interactive tap counters, inline audio recitation, haptic feedback, repetition progress tracking, and multi-day completion streaks stored in Neon PostgreSQL.
- **Distraction-Free Dua Reading & Shareable PNG Cards**: Adjustable Arabic (`Amiri` / `Noto Naskh Arabic`), Bangla (`Noto Sans Bengali`), and English font sizes, section visibility toggles, one-click Copy, Reading History tracking, and a customizable high-resolution PNG Card & WhatsApp exporter.
- **Categories, Favorites & Recently Read**: 10 default Islamic categories plus custom category CRUD with safe dua reassignment before deletion, Favorites filtering, and Recently Read history.
- **Digital Tasbih & Dhikr Counter**: Interactive circular counter with progress ring, 5 default presets, custom presets, customizable targets, Undo, confirmation-protected Reset, optional vibration feedback, automatic completed-round saving, and daily/weekly statistics.
- **Daily Prayer Times & Qibla Compass**: Live [AlAdhan Prayer Times API](https://aladhan.com/prayer-times-api) integration with 1-second next-prayer countdown, Hijri date, geolocation or manual city/country selection, Qibla bearing & interactive live Compass finder, calculation method & Asr madhhab settings, and Monthly Prayer Calendar.
- **Background Web Push (VAPID) Notifications & Bilingual UI (`বাংলা | EN`)**: Service Worker (`/sw.js`) + VAPID push subscription & `/api/push/dispatch` scheduler alongside open-tab notification fallback, Bangla-first interface with per-account Neon persistence, and Light/Dark/System themes.
- **Security & Data Portability**: Encrypted HTTP-only JWT sessions (`jose`), `bcryptjs` password hashing, show/hide password eye toggles, server-side user-ownership enforcement on every route & query, and Zod-validated JSON Backup Export & Import.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| **Styling & UI** | Tailwind CSS v4, Lucide React, custom Islamic-inspired palette (`#123D32`, `#DDEBDD`, `#FAF8F2`, `#C6A76A`) |
| **Typography** | `Amiri`, `Noto Naskh Arabic`, `Noto Sans Bengali`, `Playfair Display`, `Inter` |
| **Database & ORM** | Neon Serverless PostgreSQL (`@neondatabase/serverless`) + Drizzle ORM |
| **Authentication** | Signed HTTP-only JWT cookies (`jose`) + `bcryptjs` |
| **Validation & Tests** | Zod + Vitest (`19` unit tests) |
| **Prayer API** | AlAdhan Prayer Times API (cached in memory + `localStorage`) |
| **Hosting** | Vercel (recommended Function Region: Singapore `sin1` alongside Neon `ap-southeast-1`) |

---

## Project Structure

```text
├── drizzle/
│   ├── 0001_initial_neon_schema.sql   # Full Neon PostgreSQL schema & triggers
│   └── 0002_add_user_language.sql     # Per-user UI language preference column
├── docs/screenshots/                  # Repository showcase screenshots
├── src/
│   ├── app/
│   │   ├── (auth)/                    # Login, Signup, Forgot & Reset Password
│   │   ├── (dashboard)/               # Dashboard, My Duas, Categories, Favorites, Recently Read, Tasbih, Prayer Times, Settings
│   │   ├── api/                       # User-scoped REST API routes (auth, duas, categories, tasbih, prayer-settings, settings)
│   │   ├── dua/[id]/                  # Distraction-free Dua Reading page
│   │   ├── icon.svg & apple-icon.tsx  # Custom Noor app icons
│   │   └── page.tsx                   # Public landing page
│   ├── components/                    # Reusable UI primitives, providers & feature clients
│   ├── constants/                     # Default categories, presets, locations & bilingual i18n dictionary
│   ├── db/                            # Drizzle schema, Neon connection, bootstrapping & cached queries
│   └── lib/                           # Session auth, AlAdhan engine, Tasbih stats, Zod schemas & tests
└── README.md
```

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
4. *(Recommended)* Set **Function Region** to match your Neon database region (e.g., Singapore `sin1` for Neon `ap-southeast-1`) for low-latency server rendering.
5. Deploy!

---

## Web Push (VAPID) Background Notifications

- Set `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`, and `CRON_SECRET` in your environment (generate VAPID keys with `npx web-push generate-vapid-keys`).
- Call `GET /api/push/dispatch` (with `Authorization: Bearer <CRON_SECRET>`) from a scheduler (e.g., Vercel Pro Cron, GitHub Actions, or an external cron trigger every 1–5 minutes) to dispatch due Prayer Time and Daily Dua reminders even when Noor tabs are closed.
- Without VAPID environment variables set, Noor automatically falls back to Service Worker / in-tab notifications while a browser tab is open.
