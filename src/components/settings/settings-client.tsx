"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  Download,
  LogOut,
  Palette,
  ShieldAlert,
  Upload,
  User,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { DEFAULT_USER_SETTINGS } from "@/constants/defaults";
import { importBackupSchema, userSettingsSchema } from "@/lib/validations/noor";
import type {
  ArabicFontPreference,
  Category,
  Dua,
  Profile,
  ThemePreference,
  UserSettings,
} from "@/types/database";
import { useTheme } from "@/components/providers/theme-provider";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Input, Label, Select } from "@/components/ui/form-controls";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";

interface SettingsClientProps {
  userId: string;
  userEmail: string;
  initialProfile: Profile | null;
  initialSettings: UserSettings | null;
}

export function SettingsClient({
  userId,
  userEmail,
  initialProfile,
  initialSettings,
}: SettingsClientProps) {
  const router = useRouter();
  const { setTheme } = useTheme();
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

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleToggleReminder = async (next: boolean) => {
    if (next && typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "default") {
        const perm = await Notification.requestPermission();
        if (perm !== "granted") {
          toast({
            title: "Notification permission needed",
            description:
              "Daily reminders require browser notification permission while Noor is open.",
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
  };

  const handleSavePreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = userSettingsSchema.safeParse({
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
      const supabase = createClient();
      const [profileRes, settingsRes] = await Promise.all([
        supabase
          .from("profiles")
          .update({ display_name: displayName.trim() || null })
          .eq("id", userId),
        supabase
          .from("user_settings")
          .update(parsed.data)
          .eq("user_id", userId),
      ]);

      if (profileRes.error) throw profileRes.error;
      if (settingsRes.error) throw settingsRes.error;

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
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });
      if (error) throw error;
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
      const supabase = createClient();
      const [{ data: duas, error: duaErr }, { data: cats, error: catErr }] =
        await Promise.all([
          supabase
            .from("duas")
            .select("*, category:categories(name)")
            .eq("user_id", userId)
            .order("created_at", { ascending: true }),
          supabase
            .from("categories")
            .select("name, description, icon")
            .eq("user_id", userId),
        ]);

      if (duaErr) throw duaErr;
      if (catErr) throw catErr;

      const payload = {
        version: 1,
        exported_at: new Date().toISOString(),
        categories: (cats as Pick<Category, "name" | "description" | "icon">[]) ?? [],
        duas: ((duas as (Dua & { category?: { name: string } | null })[]) ?? []).map(
          (d) => ({
            title: d.title,
            arabic_text: d.arabic_text,
            bangla_pronunciation: d.bangla_pronunciation,
            bangla_meaning: d.bangla_meaning,
            english_translation: d.english_translation,
            category_name: d.category?.name ?? "Personal Duas",
            source_type: d.source_type,
            source_reference: d.source_reference,
            personal_notes: d.personal_notes,
            tags: d.tags ?? [],
            is_favorite: d.is_favorite,
          })
        ),
      };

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
        description: `Downloaded ${payload.duas.length} duas as JSON.`,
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

      const supabase = createClient();
      const { data: existingCats } = await supabase
        .from("categories")
        .select("*")
        .eq("user_id", userId);

      const categoryMap = new Map<string, string>(
        ((existingCats as Category[]) ?? []).map((c) => [c.name.toLowerCase(), c.id])
      );

      // Ensure any missing categories from the backup exist
      const neededNames = new Set<string>();
      for (const item of parsed.data.duas) {
        if (item.category_name) {
          neededNames.add(item.category_name.trim());
        }
      }
      for (const catName of neededNames) {
        if (!categoryMap.has(catName.toLowerCase())) {
          const meta = parsed.data.categories?.find(
            (c) => c.name.toLowerCase() === catName.toLowerCase()
          );
          const { data: createdCat } = await supabase
            .from("categories")
            .insert({
              user_id: userId,
              name: catName,
              description: meta?.description ?? null,
              icon: meta?.icon ?? "BookOpen",
              is_default: false,
            })
            .select("*")
            .single();
          if (createdCat) {
            categoryMap.set(catName.toLowerCase(), createdCat.id);
          }
        }
      }

      const fallbackCategoryId =
        categoryMap.get("personal duas") ??
        ((existingCats as Category[])?.[0]?.id ?? null);

      const rowsToInsert = parsed.data.duas.map((d) => ({
        user_id: userId,
        category_id:
          (d.category_name
            ? categoryMap.get(d.category_name.toLowerCase())
            : undefined) ?? fallbackCategoryId,
        title: d.title,
        arabic_text: d.arabic_text,
        bangla_pronunciation: d.bangla_pronunciation,
        bangla_meaning: d.bangla_meaning,
        english_translation: d.english_translation ?? null,
        source_type: d.source_type,
        source_reference: d.source_reference ?? null,
        personal_notes: d.personal_notes ?? null,
        tags: d.tags ?? [],
        is_favorite: d.is_favorite ?? false,
        is_sample: false,
      }));

      const { error: insertErr } = await supabase
        .from("duas")
        .insert(rowsToInsert);
      if (insertErr) throw insertErr;

      toast({
        title: "Backup imported",
        description: `Successfully imported ${rowsToInsert.length} duas.`,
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
    const supabase = createClient();
    await supabase.auth.signOut();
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
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/");
      router.refresh();
    } catch (err) {
      toast({
        title: "Account deletion unavailable",
        description:
          err instanceof Error
            ? err.message
            : "Configure SUPABASE_SERVICE_ROLE_KEY on the server to enable self-service deletion.",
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
          Settings
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Personalize your reading experience, reminders, account, and backups.
        </p>
      </div>

      <form onSubmit={handleSavePreferences} className="space-y-6">
        {/* Profile & Appearance */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <Palette className="h-5 w-5 text-primary" />
            <h2 className="font-heading text-xl font-semibold">
              Appearance & Profile
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="settings-name">Display Name</Label>
              <Input
                id="settings-name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="settings-theme">Theme</Label>
              <Select
                id="settings-theme"
                value={themePref}
                onChange={(e) => {
                  const val = e.target.value as ThemePreference;
                  setThemePref(val);
                  setTheme(val);
                }}
              >
                <option value="light">Light Mode</option>
                <option value="dark">Dark Mode</option>
                <option value="system">System Default</option>
              </Select>
            </div>
          </div>
        </section>

        {/* Reading Preferences */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-primary" />
            <h2 className="font-heading text-xl font-semibold">
              Reading Preferences
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div className="space-y-1.5">
              <Label htmlFor="arabic-font">Arabic Font</Label>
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
              <Label htmlFor="arabic-size">Arabic Size (px)</Label>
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
              <Label htmlFor="bangla-size">Bangla Size (px)</Label>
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
              <Label htmlFor="english-size">English Size (px)</Label>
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
              <span className="text-sm font-medium">Show Arabic Text</span>
              <Switch
                checked={showArabic}
                onCheckedChange={setShowArabic}
                aria-label="Show Arabic text"
              />
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border bg-card-soft px-4 py-3">
              <span className="text-sm font-medium">
                Show Bangla Pronunciation
              </span>
              <Switch
                checked={showPronunciation}
                onCheckedChange={setShowPronunciation}
                aria-label="Show Bangla pronunciation"
              />
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border bg-card-soft px-4 py-3">
              <span className="text-sm font-medium">Show Bangla Meaning</span>
              <Switch
                checked={showMeaning}
                onCheckedChange={setShowMeaning}
                aria-label="Show Bangla meaning"
              />
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border bg-card-soft px-4 py-3">
              <span className="text-sm font-medium">
                Show English Translation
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
                  Daily Dua Reminder
                </h2>
                <p className="text-xs text-muted-foreground">
                  Browser notifications fire at your chosen time while Noor is
                  open.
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
              <Label htmlFor="rem-time">Reminder Time</Label>
              <Input
                id="rem-time"
                type="time"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="rem-tz">Timezone</Label>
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
                  Detect Browser Timezone
                </button>
              </div>
              <Input
                id="rem-tz"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="rem-msg">Reminder Message</Label>
              <Input
                id="rem-msg"
                value={reminderMessage}
                onChange={(e) => setReminderMessage(e.target.value)}
              />
            </div>
          </div>
        </section>

        <div className="flex justify-end">
          <Button type="submit" disabled={savingAll}>
            {savingAll ? "Saving..." : "Save Preferences"}
          </Button>
        </div>
      </form>

      {/* Data Management */}
      <section className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
        <h2 className="font-heading text-xl font-semibold">
          Data Management & Backup
        </h2>
        <p className="text-sm text-muted-foreground">
          Export your entire personal dua collection as JSON or restore from a
          validated Noor backup file.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleExportJson}
            disabled={exporting}
          >
            <Download className="h-4 w-4" />
            {exporting ? "Exporting..." : "Export Duas (JSON)"}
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
            {importing ? "Importing..." : "Import Backup JSON"}
          </Button>
        </div>
      </section>

      {/* Account Security & Danger Zone */}
      <section className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-6">
        <div className="flex items-center gap-2.5">
          <User className="h-5 w-5 text-primary" />
          <div>
            <h2 className="font-heading text-xl font-semibold">Account</h2>
            <p className="text-xs text-muted-foreground">
              Signed in as {userEmail}
            </p>
          </div>
        </div>

        <form
          onSubmit={handlePasswordChange}
          className="grid gap-4 border-t border-border pt-4 sm:grid-cols-3 sm:items-end"
        >
          <div className="space-y-1.5">
            <Label htmlFor="new-pw">New Password</Label>
            <Input
              id="new-pw"
              type="password"
              placeholder="Minimum 6 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="confirm-pw">Confirm Password</Label>
            <Input
              id="confirm-pw"
              type="password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          <Button type="submit" variant="outline" disabled={updatingPassword}>
            {updatingPassword ? "Updating..." : "Change Password"}
          </Button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <Button type="button" variant="outline" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Logout
          </Button>

          <Button
            type="button"
            variant="destructive"
            onClick={() => setDeleteDialogOpen(true)}
          >
            <ShieldAlert className="h-4 w-4" />
            Delete Account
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
