"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  Check,
  Download,
  LogOut,
  Palette,
  RefreshCw,
  ShieldAlert,
  Smartphone,
  Upload,
  User,
  WifiOff,
} from "lucide-react";
import { DEFAULT_USER_SETTINGS } from "@/constants/defaults";
import { importBackupSchema, userSettingsSchema } from "@/lib/validations/noor";
import type {
  ArabicFontPreference,
  Profile,
  ThemePreference,
  UserSettings,
} from "@/types/database";
import { useTheme } from "@/components/providers/theme-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Input, Label, Select } from "@/components/ui/form-controls";
import { PasswordInput } from "@/components/ui/password-input";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";
import {
  clearUserOfflineData,
  fetchAndSaveOfflineSnapshot,
  loadOfflineSnapshot,
  type OfflineLibrarySnapshot,
} from "@/lib/offline/storage";
import {
  subscribeBrowserToPush,
  unsubscribeBrowserFromPush,
} from "@/lib/push/client";

interface SettingsClientProps {
  userEmail: string;
  initialProfile: Profile | null;
  initialSettings: UserSettings | null;
}

export function SettingsClient({
  userEmail,
  initialProfile,
  initialSettings,
}: SettingsClientProps) {
  const router = useRouter();
  const { setTheme } = useTheme();
  const { lang, t } = useLanguage();
  const { toast } = useToast();

  const [displayName, setDisplayName] = React.useState(
    initialProfile?.display_name ?? ""
  );
  const [themePref, setThemePref] = React.useState<ThemePreference>(
    initialSettings?.theme ?? DEFAULT_USER_SETTINGS.theme
  );
  const [arabicFont, setArabicFont] = React.useState<ArabicFontPreference>(
    initialSettings?.arabic_font ?? DEFAULT_USER_SETTINGS.arabic_font
  );
  const [arabicSize, setArabicSize] = React.useState(
    initialSettings?.arabic_font_size ?? DEFAULT_USER_SETTINGS.arabic_font_size
  );
  const [banglaSize, setBanglaSize] = React.useState(
    initialSettings?.bangla_font_size ?? DEFAULT_USER_SETTINGS.bangla_font_size
  );
  const [englishSize, setEnglishSize] = React.useState(
    initialSettings?.english_font_size ??
      DEFAULT_USER_SETTINGS.english_font_size
  );
  const [showArabic, setShowArabic] = React.useState(
    initialSettings?.show_arabic ?? true
  );
  const [showPronunciation, setShowPronunciation] = React.useState(
    initialSettings?.show_bangla_pronunciation ?? true
  );
  const [showMeaning, setShowMeaning] = React.useState(
    initialSettings?.show_bangla_meaning ?? true
  );
  const [showEnglish, setShowEnglish] = React.useState(
    initialSettings?.show_english_translation ?? true
  );

  const [reminderEnabled, setReminderEnabled] = React.useState(
    initialSettings?.reminder_enabled ?? false
  );
  const [reminderTime, setReminderTime] = React.useState(
    initialSettings?.reminder_time ?? DEFAULT_USER_SETTINGS.reminder_time
  );
  const [reminderMessage, setReminderMessage] = React.useState(
    initialSettings?.reminder_message ?? DEFAULT_USER_SETTINGS.reminder_message
  );
  const [timezone, setTimezone] = React.useState(
    initialSettings?.timezone ?? DEFAULT_USER_SETTINGS.timezone
  );

  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [savingAll, setSavingAll] = React.useState(false);
  const [updatingPassword, setUpdatingPassword] = React.useState(false);
  const [exporting, setExporting] = React.useState(false);
  const [importing, setImporting] = React.useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [deletingAccount, setDeletingAccount] = React.useState(false);
  const [pushConfigured, setPushConfigured] = React.useState<boolean | null>(
    null
  );
  const [testingPush, setTestingPush] = React.useState(false);
  const [offlineSnapshot, setOfflineSnapshot] =
    React.useState<OfflineLibrarySnapshot | null>(null);
  const [syncingOffline, setSyncingOffline] = React.useState(false);
  const [isInstalledApp, setIsInstalledApp] = React.useState(false);
  const [installPrompt, setInstallPrompt] = React.useState<{
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
  } | null>(null);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    fetch("/api/push/vapid-key")
      .then((r) => r.json())
      .then((d) => setPushConfigured(Boolean(d.configured)))
      .catch(() => setPushConfigured(false));

    const raf = window.requestAnimationFrame(() => {
      setOfflineSnapshot(loadOfflineSnapshot(initialSettings?.user_id));
      const standalone =
        window.matchMedia?.("(display-mode: standalone)").matches ||
        Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
      setIsInstalledApp(standalone);
    });

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(
        e as unknown as {
          prompt: () => Promise<void>;
          userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
        }
      );
    };
    const onInstalled = () => {
      setIsInstalledApp(true);
      setInstallPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, [initialSettings?.user_id]);

  const handleSyncOfflineNow = async () => {
    setSyncingOffline(true);
    try {
      const snap = await fetchAndSaveOfflineSnapshot();
      if (!snap) throw new Error("Failed");
      setOfflineSnapshot(snap);
      toast({
        title: t.pwa.syncSuccess,
        description: `${snap.duas.length} ${t.pwa.cachedDuasCount}`,
        variant: "success",
      });
    } catch {
      toast({
        title: t.pwa.syncFailed,
        variant: "error",
      });
    } finally {
      setSyncingOffline(false);
    }
  };

  const handleInstallPwa = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res.outcome === "accepted") {
      setIsInstalledApp(true);
      setInstallPrompt(null);
    }
  };

  const handleToggleReminder = async (next: boolean) => {
    if (next && typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "default") {
        const perm = await Notification.requestPermission();
        if (perm !== "granted") {
          toast({
            title: "Notification permission needed",
            description:
              "Daily reminders require notification permission.",
            variant: "error",
          });
          return;
        }
      } else if (Notification.permission === "denied") {
        toast({
          title: "Browser notifications blocked",
          description: "Allow notifications for Noor in your browser settings.",
          variant: "error",
        });
        return;
      }
    }
    setReminderEnabled(next);
    if (next) {
      void subscribeBrowserToPush();
    } else {
      void unsubscribeBrowserFromPush();
    }
  };

  const handleSendTestPush = async () => {
    setTestingPush(true);
    try {
      const subRes = await subscribeBrowserToPush();
      if (!subRes.vapidConfigured) {
        toast({
          title: t.settings.pushOpenTabBadge,
          variant: "info",
        });
        return;
      }
      const res = await fetch("/api/push/test", { method: "POST" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Test push failed");
      toast({
        title: t.settings.pushActiveBadge,
        description: `Sent to ${json.delivered} device(s).`,
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Push test failed",
        description: err instanceof Error ? err.message : "Try again.",
        variant: "error",
      });
    } finally {
      setTestingPush(false);
    }
  };

  const handleSavePreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = userSettingsSchema.safeParse({
      language: lang,
      theme: themePref,
      arabic_font: arabicFont,
      arabic_font_size: Number(arabicSize),
      bangla_font_size: Number(banglaSize),
      english_font_size: Number(englishSize),
      show_arabic: showArabic,
      show_bangla_pronunciation: showPronunciation,
      show_bangla_meaning: showMeaning,
      show_english_translation: showEnglish,
      reminder_enabled: reminderEnabled,
      reminder_time: reminderTime,
      reminder_message: reminderMessage,
      timezone,
    });

    if (!parsed.success) {
      toast({
        title: "Invalid settings",
        description: parsed.error.issues[0]?.message,
        variant: "error",
      });
      return;
    }

    setSavingAll(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          display_name: displayName.trim() || null,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not save settings.");

      setTheme(themePref);
      toast({
        title: "Settings saved",
        description: "Your Noor preferences have been updated.",
        variant: "success",
      });
      router.refresh();
    } catch (err) {
      toast({
        title: "Could not save settings",
        description: err instanceof Error ? err.message : "Try again.",
        variant: "error",
      });
    } finally {
      setSavingAll(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      toast({
        title: "Password too short",
        description: "Use at least 6 characters.",
        variant: "error",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({
        title: "Passwords do not match",
        variant: "error",
      });
      return;
    }

    setUpdatingPassword(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: newPassword }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Password update failed.");
      setNewPassword("");
      setConfirmPassword("");
      toast({
        title: "Password updated",
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Password update failed",
        description: err instanceof Error ? err.message : "Try again.",
        variant: "error",
      });
    } finally {
      setUpdatingPassword(false);
    }
  };

  const handleExportJson = async () => {
    setExporting(true);
    try {
      const res = await fetch("/api/settings/export");
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.error || "Export failed.");

      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `noor-duas-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);

      toast({
        title: "Backup exported",
        description: `Downloaded ${payload.duas?.length ?? 0} duas as JSON.`,
        variant: "success",
      });
    } catch (err) {
      toast({
        title: "Export failed",
        description: err instanceof Error ? err.message : "Try again.",
        variant: "error",
      });
    } finally {
      setExporting(false);
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    try {
      const text = await file.text();
      const rawJson = JSON.parse(text);
      const parsed = importBackupSchema.safeParse(rawJson);

      if (!parsed.success) {
        throw new Error(
          parsed.error.issues[0]?.message ?? "Invalid Noor JSON backup format."
        );
      }

      const res = await fetch("/api/settings/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Import failed.");

      toast({
        title: "Backup imported",
        description: `Successfully imported ${json.imported} duas.`,
        variant: "success",
      });
      router.refresh();
    } catch (err) {
      toast({
        title: "Import failed",
        description:
          err instanceof Error ? err.message : "Could not parse backup file.",
        variant: "error",
      });
    } finally {
      setImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const handleDeleteAccount = async () => {
    setDeletingAccount(true);
    try {
      const res = await fetch("/api/account/delete", { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Could not delete account.");
      }
      router.push("/");
      router.refresh();
    } catch (err) {
      toast({
        title: "Account deletion failed",
        description:
          err instanceof Error ? err.message : "Could not delete account.",
        variant: "error",
      });
      setDeleteDialogOpen(false);
    } finally {
      setDeletingAccount(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-heading text-3xl font-semibold text-foreground">
          {t.settings.title}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {t.settings.subtitle}
        </p>
      </div>

      <form onSubmit={handleSavePreferences} className="space-y-6">
        {/* Profile & Appearance */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Palette className="h-5 w-5 text-primary" />
              <h2 className="font-heading text-xl font-semibold">
                {t.settings.appearanceProfile}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {t.settings.interfaceLanguage}
              </span>
              <LanguageToggle />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="settings-name">{t.settings.displayName}</Label>
              <Input
                id="settings-name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="settings-theme">{t.settings.theme}</Label>
              <Select
                id="settings-theme"
                value={themePref}
                onChange={(e) => {
                  const val = e.target.value as ThemePreference;
                  setThemePref(val);
                  setTheme(val);
                }}
              >
                <option value="light">{t.settings.lightMode}</option>
                <option value="dark">{t.settings.darkMode}</option>
                <option value="system">{t.settings.systemDefault}</option>
              </Select>
            </div>
          </div>
        </section>

        {/* Reading Preferences */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-primary" />
            <h2 className="font-heading text-xl font-semibold">
              {t.settings.readingPrefs}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div className="space-y-1.5">
              <Label htmlFor="arabic-font">{t.settings.arabicFont}</Label>
              <Select
                id="arabic-font"
                value={arabicFont}
                onChange={(e) =>
                  setArabicFont(e.target.value as ArabicFontPreference)
                }
              >
                <option value="amiri">Amiri</option>
                <option value="noto-naskh">Noto Naskh Arabic</option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="arabic-size">{t.settings.arabicSize}</Label>
              <Input
                id="arabic-size"
                type="number"
                min={20}
                max={56}
                value={arabicSize}
                onChange={(e) => setArabicSize(Number(e.target.value))}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="bangla-size">{t.settings.banglaSize}</Label>
              <Input
                id="bangla-size"
                type="number"
                min={14}
                max={32}
                value={banglaSize}
                onChange={(e) => setBanglaSize(Number(e.target.value))}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="english-size">{t.settings.englishSize}</Label>
              <Input
                id="english-size"
                type="number"
                min={12}
                max={28}
                value={englishSize}
                onChange={(e) => setEnglishSize(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-xl border border-border bg-card-soft px-4 py-3">
              <span className="text-sm font-medium">
                {t.settings.showArabic}
              </span>
              <Switch
                checked={showArabic}
                onCheckedChange={setShowArabic}
                aria-label="Show Arabic text"
              />
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border bg-card-soft px-4 py-3">
              <span className="text-sm font-medium">
                {t.settings.showBanglaPron}
              </span>
              <Switch
                checked={showPronunciation}
                onCheckedChange={setShowPronunciation}
                aria-label="Show Bangla pronunciation"
              />
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border bg-card-soft px-4 py-3">
              <span className="text-sm font-medium">
                {t.settings.showBanglaMeaning}
              </span>
              <Switch
                checked={showMeaning}
                onCheckedChange={setShowMeaning}
                aria-label="Show Bangla meaning"
              />
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border bg-card-soft px-4 py-3">
              <span className="text-sm font-medium">
                {t.settings.showEnglish}
              </span>
              <Switch
                checked={showEnglish}
                onCheckedChange={setShowEnglish}
                aria-label="Show English translation"
              />
            </div>
          </div>
        </section>

        {/* Reminder Settings */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Bell className="h-5 w-5 text-accent" />
              <div>
                <h2 className="font-heading text-xl font-semibold">
                  {t.settings.dailyReminder}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {t.settings.dailyReminderSub}
                </p>
              </div>
            </div>
            <Switch
              checked={reminderEnabled}
              onCheckedChange={handleToggleReminder}
              aria-label="Enable daily reminder"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="rem-time">{t.settings.reminderTime}</Label>
              <Input
                id="rem-time"
                type="time"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="rem-tz">{t.settings.timezone}</Label>
                <button
                  type="button"
                  onClick={() =>
                    setTimezone(
                      Intl.DateTimeFormat().resolvedOptions().timeZone ||
                        "Asia/Dhaka"
                    )
                  }
                  className="text-xs font-medium text-primary hover:underline"
                >
                  {t.settings.detectTimezone}
                </button>
              </div>
              <Input
                id="rem-tz"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="rem-msg">{t.settings.reminderMessage}</Label>
              <Input
                id="rem-msg"
                value={reminderMessage}
                onChange={(e) => setReminderMessage(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card-soft px-4 py-3 text-xs">
            <span className="font-medium text-muted-foreground">
              {pushConfigured
                ? t.settings.pushActiveBadge
                : t.settings.pushOpenTabBadge}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void handleSendTestPush()}
              disabled={testingPush}
            >
              {testingPush ? "..." : t.settings.sendTestPush}
            </Button>
          </div>
        </section>

        <div className="flex justify-end">
          <Button type="submit" disabled={savingAll}>
            {savingAll ? t.settings.saving : t.settings.savePrefs}
          </Button>
        </div>
      </form>

      {/* Offline Mode & PWA Installability */}
      <section className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Smartphone className="h-5 w-5 text-primary" />
            <div>
              <h2 className="font-heading text-xl font-semibold">
                {t.pwa.offlineTitle}
              </h2>
              <p className="text-sm text-muted-foreground">
                {t.pwa.offlineDesc}
              </p>
            </div>
          </div>

          {isInstalledApp ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Check className="h-3.5 w-3.5" />
              {t.pwa.installedBadge}
            </span>
          ) : installPrompt ? (
            <Button
              type="button"
              size="sm"
              onClick={() => void handleInstallPwa()}
            >
              <Download className="h-4 w-4" />
              {t.pwa.installApp}
            </Button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card-soft px-4 py-3 text-xs">
          <div className="space-y-0.5">
            <p className="font-medium text-foreground">
              {offlineSnapshot
                ? `${t.pwa.cachedDuasCount}: ${offlineSnapshot.duas.length}`
                : t.pwa.notSyncedYet}
            </p>
            {offlineSnapshot && (
              <p className="text-muted-foreground">
                {t.pwa.lastSynced}:{" "}
                {new Date(offlineSnapshot.syncedAt).toLocaleString()}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void handleSyncOfflineNow()}
              disabled={syncingOffline}
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${syncingOffline ? "animate-spin" : ""}`}
              />
              {syncingOffline ? t.pwa.syncingOffline : t.pwa.syncOfflineBtn}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => router.push("/offline")}
            >
              <WifiOff className="h-3.5 w-3.5" />
              {t.pwa.openOfflineReader}
            </Button>
          </div>
        </div>

        {!isInstalledApp && !installPrompt && (
          <p className="text-xs text-muted-foreground">{t.pwa.iosHint}</p>
        )}
      </section>

      {/* Data Management */}
      <section className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
        <h2 className="font-heading text-xl font-semibold">
          {t.settings.dataManagement}
        </h2>
        <p className="text-sm text-muted-foreground">
          {t.settings.dataManagementSub}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleExportJson}
            disabled={exporting}
          >
            <Download className="h-4 w-4" />
            {exporting ? "..." : t.settings.exportJson}
          </Button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleImportFile}
          />
          <Button
            type="button"
            variant="secondary"
            onClick={() => fileInputRef.current?.click()}
            disabled={importing}
          >
            <Upload className="h-4 w-4" />
            {importing ? "..." : t.settings.importJson}
          </Button>
        </div>
      </section>

      {/* Account Security & Danger Zone */}
      <section className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-6">
        <div className="flex items-center gap-2.5">
          <User className="h-5 w-5 text-primary" />
          <div>
            <h2 className="font-heading text-xl font-semibold">
              {t.settings.account}
            </h2>
            <p className="text-xs text-muted-foreground">
              {t.settings.signedInAs} {userEmail}
            </p>
          </div>
        </div>

        <form
          onSubmit={handlePasswordChange}
          className="grid gap-4 border-t border-border pt-4 sm:grid-cols-3 sm:items-end"
        >
          <div className="space-y-1.5">
            <Label htmlFor="new-pw">{t.settings.newPw}</Label>
            <PasswordInput
              id="new-pw"
              placeholder="Minimum 6 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="confirm-pw">{t.settings.confirmPw}</Label>
            <PasswordInput
              id="confirm-pw"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          <Button type="submit" variant="outline" disabled={updatingPassword}>
            {updatingPassword ? "..." : t.settings.changePw}
          </Button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={async () => {
              await clearUserOfflineData(initialSettings?.user_id);
              await handleLogout();
            }}
          >
            <LogOut className="h-4 w-4" />
            {t.settings.logout}
          </Button>

          <Button
            type="button"
            variant="destructive"
            onClick={() => setDeleteDialogOpen(true)}
          >
            <ShieldAlert className="h-4 w-4" />
            {t.settings.deleteAccount}
          </Button>
        </div>
      </section>

      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteAccount}
        title="Permanently Delete Account?"
        description="All of your saved duas, categories, reading history, Tasbih records, and settings will be permanently erased."
        confirmLabel="Delete My Account"
        loading={deletingAccount}
      />
    </div>
  );
}
