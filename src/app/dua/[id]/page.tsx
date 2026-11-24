import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ensureUserBootstrapped } from "@/lib/supabase/bootstrap";
import { AppShell } from "@/components/layout/app-shell";
import { DuaReaderClient } from "@/components/reading/dua-reader-client";
import type { Dua } from "@/types/database";

export default async function DuaReadingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [{ profile, settings, prayerSettings }, { data: dua }] =
    await Promise.all([
      ensureUserBootstrapped(user),
      supabase
        .from("duas")
        .select("*, category:categories(*)")
        .eq("id", id)
        .eq("user_id", user.id)
        .maybeSingle(),
    ]);

  if (!dua) {
    notFound();
  }

  // Record reading history ONLY when the reading page is actually opened
  await supabase.from("reading_history").upsert(
    {
      user_id: user.id,
      dua_id: dua.id,
      last_read_at: new Date().toISOString(),
    },
    { onConflict: "user_id,dua_id" }
  );

  return (
    <AppShell
      userId={user.id}
      userEmail={user.email ?? ""}
      profile={profile}
      initialSettings={settings}
      prayerSettings={prayerSettings}
    >
      <DuaReaderClient
        userId={user.id}
        initialDua={dua as Dua}
        initialSettings={settings}
      />
    </AppShell>
  );
}
