import { ensureUserBootstrapped } from "@/db/bootstrap";
import { getSession } from "@/lib/auth/session";
import { SettingsClient } from "@/components/settings/settings-client";

export default async function SettingsPage() {
  const session = await getSession();
  if (!session) return null;

  const { profile, settings } = await ensureUserBootstrapped(
    session.userId,
    session.email.split("@")[0] || "Reader"
  );

  return (
    <SettingsClient
      userEmail={session.email}
      initialProfile={profile}
      initialSettings={settings}
    />
  );
}
