import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { ensureUserBootstrapped } from "@/lib/supabase/bootstrap";
import { AppShell } from "@/components/layout/app-shell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isConfigured } = getSupabaseEnv();
  if (!isConfigured) {
    redirect("/");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { profile, settings, prayerSettings } = await ensureUserBootstrapped(
    user
  );

  return (
    <AppShell
      userId={user.id}
      userEmail={user.email ?? ""}
      profile={profile}
      initialSettings={settings}
      prayerSettings={prayerSettings}
    >
      {children}
    </AppShell>
  );
}
