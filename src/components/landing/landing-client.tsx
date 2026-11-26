"use client";

import Link from "next/link";
import {
  BookOpen,
  Clock,
  Heart,
  MoonStar,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export function LandingClient({ isConfigured }: { isConfigured: boolean }) {
  const { lang, t } = useLanguage();
  const icons = [BookOpen, Sparkles, Clock, ShieldCheck];

  return (
    <div
      className={cn(
        "noor-arch-pattern min-h-screen flex flex-col",
        lang === "bn" && "font-bengali"
      )}
    >
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm sm:h-10 sm:w-10">
            <MoonStar className="h-5 w-5" />
          </div>
          <div>
            <span className="font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {t.brandName}
            </span>
            <p className="text-[10px] tracking-wide text-muted-foreground uppercase sm:text-[11px]">
              {t.brandTag}
            </p>
          </div>
        </Link>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <LanguageToggle compact />
          <Link href="/login">
            <Button variant="ghost" size="sm">
              {t.landing.signIn}
            </Button>
          </Link>
          <Link href="/signup">
            <Button size="sm">{t.landing.getStarted}</Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 md:py-20">
        {!isConfigured && (
          <div className="mb-8 rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4 text-sm text-foreground">
            <strong>Setup notice:</strong> Configure{" "}
            <code className="rounded bg-card px-1.5 py-0.5 text-xs">
              DATABASE_URL
            </code>{" "}
            and{" "}
            <code className="rounded bg-card px-1.5 py-0.5 text-xs">
              AUTH_SECRET
            </code>{" "}
            in{" "}
            <code className="rounded bg-card px-1.5 py-0.5 text-xs">
              .env.local
            </code>{" "}
            and apply{" "}
            <code className="rounded bg-card px-1.5 py-0.5 text-xs">
              drizzle/0001_initial_neon_schema.sql
            </code>{" "}
            to your Neon PostgreSQL database.
          </div>
        )}

        <div className="mx-auto max-w-3xl text-center">
          <p className="font-arabic text-2xl text-primary md:text-3xl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            {t.landing.badge}
          </div>
          <h1 className="font-heading mt-5 text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-6xl">
            {t.landing.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {t.landing.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="px-7">
                {t.landing.createLibrary}
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="px-7">
                {t.landing.signInToNoor}
              </Button>
            </Link>
          </div>
        </div>

        <section className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.landing.features.map((feat, idx) => {
            const Icon = icons[idx] ?? BookOpen;
            return (
              <div
                key={feat.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-xs"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-heading text-lg font-semibold">
                  {feat.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 border-t border-border px-4 py-6 text-center text-xs text-muted-foreground sm:flex-row sm:px-6 sm:text-left">
        <span className="flex items-center gap-1.5">
          <Heart className="h-3.5 w-3.5 text-accent" /> {t.brandName} —{" "}
          {t.brandTag}
        </span>
        <span>{t.landing.footerRight}</span>
      </footer>
    </div>
  );
}
