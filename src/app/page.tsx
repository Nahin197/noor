import Link from "next/link";
import { redirect } from "next/navigation";
import {
  BookOpen,
  Clock,
  Heart,
  MoonStar,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { Button } from "@/components/ui/button";

export default async function LandingPage() {
  const { isConfigured } = getSupabaseEnv();

  if (isConfigured) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      redirect("/dashboard");
    }
  }

  return (
    <div className="noor-arch-pattern min-h-screen flex flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <MoonStar className="h-5 w-5" />
          </div>
          <div>
            <span className="font-heading text-xl font-semibold tracking-tight text-foreground">
              Noor
            </span>
            <p className="text-[11px] tracking-wide text-muted-foreground uppercase">
              Personal Dua Library
            </p>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link href="/signup">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-12 md:py-20">
        {!isConfigured && (
          <div className="mb-8 rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4 text-sm text-foreground">
            <strong>Setup notice:</strong> Configure{" "}
            <code className="rounded bg-card px-1.5 py-0.5 text-xs">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            and{" "}
            <code className="rounded bg-card px-1.5 py-0.5 text-xs">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>{" "}
            in <code className="rounded bg-card px-1.5 py-0.5 text-xs">.env.local</code>{" "}
            and apply the SQL migration in{" "}
            <code className="rounded bg-card px-1.5 py-0.5 text-xs">
              supabase/migrations/
            </code>{" "}
            to enable authentication and cloud persistence.
          </div>
        )}

        <div className="mx-auto max-w-3xl text-center">
          <p className="font-arabic text-2xl text-primary md:text-3xl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Private, peaceful, and distraction-free
          </div>
          <h1 className="font-heading mt-5 text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-6xl">
            Keep the duas close to your heart.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Noor is your personal Islamic sanctuary to preserve, organize, and
            read duas with crisp Arabic typography, Bangla pronunciation, Bangla
            meaning, digital Tasbih, and live prayer times.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="px-7">
                Create Your Library
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="px-7">
                Sign In to Noor
              </Button>
            </Link>
          </div>
        </div>

        <section className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="font-heading text-lg font-semibold">
              Focused Dua Reading
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Original Arabic with harakat, Bengali pronunciation, Bangla &
              English meanings, and personal notes.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <Sparkles className="h-5 w-5" />
            </div>
            <h2 className="font-heading text-lg font-semibold">
              Digital Tasbih
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Tactile circular Dhikr counter with custom targets, undo, haptic
              feedback, and saved session statistics.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <Clock className="h-5 w-5" />
            </div>
            <h2 className="font-heading text-lg font-semibold">
              Daily Prayer Times
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Live next-prayer countdown, Hijri calendar, calculation method
              controls, and monthly timetables.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="font-heading text-lg font-semibold">
              Private by Design
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Protected with Supabase Row Level Security so your personal
              supplications and notes belong strictly to you.
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-border px-6 py-6 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Heart className="h-3.5 w-3.5 text-accent" /> Noor — Personal Dua
          Library
        </span>
        <span>Peaceful daily remembrance</span>
      </footer>
    </div>
  );
}
