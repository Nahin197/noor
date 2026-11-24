import { createClient } from "@/lib/supabase/server";
import type { TasbihPreset, TasbihSession } from "@/types/database";
import { TasbihClient } from "@/components/tasbih/tasbih-client";

export default async function TasbihPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const [{ data: presets }, { data: sessions }] = await Promise.all([
    supabase
      .from("tasbih_presets")
      .select("*")
      .eq("user_id", user.id)
      .order("is_default", { ascending: false })
      .order("created_at", { ascending: true }),
    supabase
      .from("tasbih_sessions")
      .select("*")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .limit(40),
  ]);

  return (
    <TasbihClient
      userId={user.id}
      initialPresets={(presets as TasbihPreset[]) ?? []}
      initialSessions={(sessions as TasbihSession[]) ?? []}
    />
  );
}
