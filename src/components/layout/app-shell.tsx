"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  Clock,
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
  X,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { createClient } from "@/lib/supabase/client";
import { useTheme } from "@/components/providers/theme-provider";
import { useToast } from "@/components/ui/toast";
import { Switch } from "@/components/ui/switch";
import { ReminderScheduler } from "@/components/layout/reminder-scheduler";
import type { PrayerSettings, Profile, UserSettings } from "@/types/database";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/duas", label: "My Duas", icon: BookOpen },
  { href: "/categories", label: "Categories", icon: FolderHeart },
  { href: "/favorites", label: "Favorites", icon: Heart },
  { href: "/recently-read", label: "Recently Read", icon: History },
  { href: "/tasbih", label: "Tasbih", icon: Sparkles },
  { href: "/prayer-times", label: "Prayer Times", icon: Clock },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

const MOBILE_PRIMARY_TABS = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/duas", label: "Duas", icon: BookOpen },
  { href: "/tasbih", label: "Tasbih", icon: Sparkles },
  { href: "/prayer-times", label: "Prayer", icon: Clock },
] as const;

interface AppShellProps {
  children: React.ReactNode;
  userEmail: string;
  userId: string;
  profile: Profile | null;
  initialSettings: UserSettings | null;
  prayerSettings: PrayerSettings | null;
}

export function AppShell({
  children,
  userEmail,
  userId,
  profile,
  initialSettings,
  prayerSettings,
}: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { toast } = useToast();

  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [reminderOverride, setReminderOverride] = React.useState<
    boolean | null
  >(null);
  const reminderEnabled =
    reminderOverride ?? initialSettings?.reminder_enabled ?? false;
  const [updatingReminder, setUpdatingReminder] = React.useState(false);

  React.useEffect(() => {
    if (initialSettings?.theme) {
      const stored = window.localStorage.getItem("noor-theme");
      if (!stored) {
        setTheme(initialSettings.theme);
      }
    }
  }, [initialSettings?.theme, setTheme]);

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

      const supabase = createClient();
      const { error } = await supabase
        .from("user_settings")
        .update({ reminder_enabled: next })
        .eq("user_id", userId);

      if (error) throw error;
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
      const supabase = createClient();
      await supabase
        .from("user_settings")
        .update({ theme: next })
        .eq("user_id", userId);
    } catch {
      // Local theme still applies immediately
    }
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const sidebarContent = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 py-5">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <MoonStar className="h-5 w-5" />
          </div>
          <div>
            <span className="font-heading text-xl font-semibold text-foreground">
              Noor
            </span>
            <p className="text-[11px] tracking-wider text-muted-foreground uppercase">
              Dua Library
            </p>
          </div>
        </Link>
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
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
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
        <div className="flex items-center justify-between rounded-xl bg-card-soft px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <Bell className="h-4 w-4 text-accent" />
            <div>
              <p className="text-xs font-medium text-foreground">
                Daily Reminder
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
            aria-label="Logout"
            title="Logout"
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex">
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
            <span className="font-heading text-lg font-semibold">Noor</span>
          </Link>
          <div className="flex items-center gap-2">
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

        <main className="noor-arch-pattern flex-1 px-4 py-6 pb-24 sm:px-6 md:px-8 md:py-8 md:pb-10">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-border bg-card/95 px-2 py-2 backdrop-blur-sm md:hidden"
      >
        {MOBILE_PRIMARY_TABS.map((tab) => {
          const active = pathname === tab.href;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-xl px-3 py-1 text-[11px] font-medium transition-colors",
                active ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col items-center gap-1 rounded-xl px-3 py-1 text-[11px] font-medium text-muted-foreground"
        >
          <Menu className="h-4 w-4" />
          <span>More</span>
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
          <div className="relative z-10 flex h-full w-72 flex-col bg-card shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute top-4 right-4 rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent(() => setMobileMenuOpen(false))}
          </div>
        </div>
      )}
    </div>
  );
}
