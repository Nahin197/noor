"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  Clock,
  Download,
  FolderHeart,
  Heart,
  History,
  Home,
  LogOut,
  Menu,
  Moon,
  MoonStar,
  Settings,
  Sparkles,
  Sun,
  Sunrise,
  WifiOff,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useTheme } from "@/components/providers/theme-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { useToast } from "@/components/ui/toast";
import { Switch } from "@/components/ui/switch";
import { ReminderScheduler } from "@/components/layout/reminder-scheduler";
import {
  clearUserOfflineData,
  fetchAndSaveOfflineSnapshot,
  flushAdhkarQueue,
  flushTasbihQueue,
} from "@/lib/offline/storage";
import {
  registerNoorServiceWorker,
  subscribeBrowserToPush,
  unsubscribeBrowserFromPush,
} from "@/lib/push/client";
import type { PrayerSettings, Profile, UserSettings } from "@/types/database";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

interface AppShellProps {
  children: React.ReactNode;
  userEmail: string;
  profile: Profile | null;
  initialSettings: UserSettings | null;
  prayerSettings: PrayerSettings | null;
}

export function AppShell({
  children,
  userEmail,
  profile,
  initialSettings,
  prayerSettings,
}: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { lang, t, bindAccountLanguage } = useLanguage();
  const { toast } = useToast();

  React.useEffect(() => {
    const accountLang = initialSettings?.language === "en" ? "en" : "bn";
    let cleanup: (() => void) | undefined;
    const raf = window.requestAnimationFrame(() => {
      cleanup = bindAccountLanguage(accountLang);
    });
    return () => {
      window.cancelAnimationFrame(raf);
      cleanup?.();
    };
  }, [initialSettings?.language, bindAccountLanguage]);

  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [reminderOverride, setReminderOverride] = React.useState<
    boolean | null
  >(null);
  const reminderEnabled =
    reminderOverride ?? initialSettings?.reminder_enabled ?? false;
  const [updatingReminder, setUpdatingReminder] = React.useState(false);
  const [isOnline, setIsOnline] = React.useState(true);
  const [installPrompt, setInstallPrompt] =
    React.useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = React.useState(false);

  const userId = initialSettings?.user_id ?? profile?.id ?? null;

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    void registerNoorServiceWorker();

    const raf = window.requestAnimationFrame(() => {
      setIsOnline(navigator.onLine);
      const standaloneMode =
        window.matchMedia?.("(display-mode: standalone)").matches ||
        Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
      setIsStandalone(standaloneMode);
    });

    const syncWhenOnline = async () => {
      setIsOnline(true);
      if (userId) {
        await Promise.allSettled([
          flushAdhkarQueue(userId),
          flushTasbihQueue(userId),
        ]);
      }
      void fetchAndSaveOfflineSnapshot();
    };

    const handleOffline = () => setIsOnline(false);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setInstallPrompt(null);
      setIsStandalone(true);
    };

    if (navigator.onLine) {
      void syncWhenOnline();
    }

    window.addEventListener("online", syncWhenOnline);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("online", syncWhenOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, [userId]);

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const result = await installPrompt.userChoice;
    if (result.outcome === "accepted") {
      setInstallPrompt(null);
      setIsStandalone(true);
    }
  };

  React.useEffect(() => {
    if (initialSettings?.theme) {
      const stored = window.localStorage.getItem("noor-theme");
      if (!stored) {
        setTheme(initialSettings.theme);
      }
    }
  }, [initialSettings?.theme, setTheme]);

  const navItems = [
    { href: "/dashboard", label: t.nav.home, icon: Home },
    { href: "/adhkar", label: t.nav.adhkar, icon: Sunrise },
    { href: "/duas", label: t.nav.myDuas, icon: BookOpen },
    { href: "/categories", label: t.nav.categories, icon: FolderHeart },
    { href: "/favorites", label: t.nav.favorites, icon: Heart },
    { href: "/recently-read", label: t.nav.recentlyRead, icon: History },
    { href: "/tasbih", label: t.nav.tasbih, icon: Sparkles },
    { href: "/prayer-times", label: t.nav.prayerTimes, icon: Clock },
    { href: "/settings", label: t.nav.settings, icon: Settings },
  ] as const;

  const mobilePrimaryTabs = [
    { href: "/dashboard", label: t.nav.home, icon: Home },
    { href: "/duas", label: t.nav.duasShort, icon: BookOpen },
    { href: "/tasbih", label: t.nav.tasbih, icon: Sparkles },
    { href: "/prayer-times", label: t.nav.prayerShort, icon: Clock },
  ] as const;

  const displayName =
    profile?.display_name?.trim() || userEmail.split("@")[0] || "Reader";
  const initial = displayName.charAt(0).toUpperCase();

  const handleToggleReminder = async (next: boolean) => {
    setUpdatingReminder(true);
    try {
      if (next && typeof window !== "undefined" && "Notification" in window) {
        if (Notification.permission === "default") {
          const perm = await Notification.requestPermission();
          if (perm !== "granted") {
            toast({
              title: "Notification permission declined",
              description:
                "Browser reminders require notification permission while Noor is open.",
              variant: "error",
            });
            setUpdatingReminder(false);
            return;
          }
        } else if (Notification.permission === "denied") {
          toast({
            title: "Notifications blocked in browser",
            description:
              "Enable notifications for this site in your browser settings.",
            variant: "error",
          });
          setUpdatingReminder(false);
          return;
        }
      }

      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reminder_enabled: next }),
      });

      if (!res.ok) throw new Error("Failed to update reminder");
      if (next) {
        void subscribeBrowserToPush();
      } else {
        void unsubscribeBrowserFromPush();
      }
      setReminderOverride(next);
      toast({
        title: next ? "Daily reminder enabled" : "Daily reminder paused",
        description: next
          ? `Scheduled for ${initialSettings?.reminder_time ?? "06:30"} while Noor is open.`
          : "You can re-enable reminders anytime.",
        variant: "success",
      });
      router.refresh();
    } catch {
      toast({
        title: "Could not update reminder",
        description: "Please try again.",
        variant: "error",
      });
    } finally {
      setUpdatingReminder(false);
    }
  };

  const handleToggleTheme = async () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: next }),
      });
    } catch {
      // Local theme still applies immediately
    }
  };

  const handleLogout = async () => {
    await clearUserOfflineData(userId);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const sidebarContent = (onNavigate?: () => void, isDrawer = false) => (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-5 py-5">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex min-w-0 items-center gap-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <MoonStar className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <span className="font-heading text-xl font-semibold text-foreground">
              {t.brandName}
            </span>
            <p className="truncate text-[11px] tracking-wider text-muted-foreground uppercase">
              {t.duaLibrary}
            </p>
          </div>
        </Link>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label="Toggle light or dark mode"
            className="rounded-xl border border-border bg-card-soft p-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4 text-accent" />
            ) : (
              <Moon className="h-4 w-4 text-primary" />
            )}
          </button>
          {isDrawer && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="rounded-xl border border-border bg-card-soft p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="px-4 pb-2">
        <LanguageToggle className="w-full justify-between px-1 py-1" />
      </div>

      <nav
        className="flex-1 space-y-1 overflow-y-auto px-3 py-2"
        aria-label="Main navigation"
      >
        {navItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href === "/duas" && pathname.startsWith("/dua/"));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                active
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4 space-y-3">
        {!isStandalone && installPrompt && (
          <button
            type="button"
            onClick={() => void handleInstallApp()}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary/35 bg-primary/10 px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/15"
          >
            <Download className="h-3.5 w-3.5" />
            {t.pwa.installApp}
          </button>
        )}

        <div className="flex items-center justify-between rounded-xl bg-card-soft px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <Bell className="h-4 w-4 text-accent" />
            <div>
              <p className="text-xs font-medium text-foreground">
                {t.nav.dailyReminder}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {initialSettings?.reminder_time ?? "06:30"}
              </p>
            </div>
          </div>
          <Switch
            checked={reminderEnabled}
            onCheckedChange={handleToggleReminder}
            disabled={updatingReminder}
            aria-label="Toggle daily dua reminder"
          />
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-3 py-2.5">
          <Link
            href="/settings"
            onClick={onNavigate}
            className="flex min-w-0 items-center gap-2.5"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
              {initial}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {displayName}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {userEmail}
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            aria-label={t.nav.logout}
            title={t.nav.logout}
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={cn(
        "min-h-screen bg-background text-foreground flex",
        lang === "bn" && "font-bengali"
      )}
    >
      <ReminderScheduler
        userSettings={initialSettings}
        prayerSettings={prayerSettings}
      />

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-68 md:shrink-0 md:flex-col md:border-r md:border-border md:bg-card md:sticky md:top-0 md:h-screen">
        {sidebarContent()}
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/95 px-4 py-3 backdrop-blur-sm md:hidden">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <MoonStar className="h-4 w-4" />
            </div>
            <span className="font-heading text-lg font-semibold">
              {t.brandName}
            </span>
          </Link>
          <div className="flex items-center gap-2">
            {!isStandalone && installPrompt && (
              <button
                type="button"
                onClick={() => void handleInstallApp()}
                aria-label={t.pwa.installApp}
                className="rounded-xl border border-primary/35 bg-primary/10 p-2 text-primary"
              >
                <Download className="h-4 w-4" />
              </button>
            )}
            <LanguageToggle compact />
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label="Toggle theme"
              className="rounded-xl border border-border bg-card-soft p-2 text-muted-foreground"
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4 text-accent" />
              ) : (
                <Moon className="h-4 w-4 text-primary" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-xl border border-border bg-card-soft p-2 text-foreground"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="noor-arch-pattern min-w-0 flex-1 overflow-x-clip px-4 py-6 pb-24 sm:px-6 md:px-8 md:py-8 md:pb-10">
          {!isOnline && (
            <div className="mx-auto mb-4 flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 rounded-2xl border border-accent/40 bg-accent/10 px-4 py-2.5 text-xs text-foreground">
              <div className="flex items-center gap-2">
                <WifiOff className="h-4 w-4 shrink-0 text-accent" />
                <span>{t.pwa.offlineBanner}</span>
              </div>
              <Link
                href="/offline"
                className="font-semibold text-primary underline-offset-2 hover:underline"
              >
                {t.pwa.openOfflineReader}
              </Link>
            </div>
          )}
          <div className="mx-auto w-full min-w-0 max-w-6xl">{children}</div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-border bg-card/95 px-1.5 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden"
      >
        {mobilePrimaryTabs.map((tab) => {
          const active = pathname === tab.href;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl px-1.5 py-1 text-[11px] font-medium transition-colors",
                active ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate max-w-full">{tab.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl px-1.5 py-1 text-[11px] font-medium text-muted-foreground"
        >
          <Menu className="h-4 w-4 shrink-0" />
          <span className="truncate max-w-full">{t.nav.more}</span>
        </button>
      </nav>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation drawer"
        >
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-card shadow-2xl">
            {sidebarContent(() => setMobileMenuOpen(false), true)}
          </div>
        </div>
      )}
    </div>
  );
}
