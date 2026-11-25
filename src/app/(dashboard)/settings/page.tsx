import { getUserProfileAndSettings } from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { SettingsClient } from "@/components/settings/settings-client";

export default async function SettingsPage() {
  const session = await getSession();
  if (!session) return null;

  const { profile, settings } = await getUserProfileAndSettings(session.userId);

  return (
    <SettingsClient
      userEmail={session.email}
      initialProfile={profile}
      initialSettings={settings}
    />
  );
}
