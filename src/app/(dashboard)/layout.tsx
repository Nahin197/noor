import { redirect } from "next/navigation";
import { getDatabaseEnv } from "@/db";
import { ensureUserBootstrapped } from "@/db/bootstrap";
import { getSession } from "@/lib/auth/session";
import { AppShell } from "@/components/layout/app-shell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!getDatabaseEnv().isConfigured) {
    redirect("/");
  }

  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { profile, settings, prayerSettings } = await ensureUserBootstrapped(
    session.userId,
    session.email.split("@")[0] || "Reader"
  );

  return (
    <AppShell
      userEmail={session.email}
      profile={profile}
      initialSettings={settings}
      prayerSettings={prayerSettings}
    >
      {children}
    </AppShell>
  );
}
