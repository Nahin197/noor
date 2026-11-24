import { createClient } from "@/lib/supabase/server";
import type { Profile, UserSettings } from "@/types/database";
import { SettingsClient } from "@/components/settings/settings-client";

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const [{ data: profile }, { data: settings }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    supabase
      .from("user_settings")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle(),
  ]);

  return (
    <SettingsClient
      userId={user.id}
      userEmail={user.email ?? ""}
      initialProfile={(profile as Profile) ?? null}
      initialSettings={(settings as UserSettings) ?? null}
    />
  );
}
