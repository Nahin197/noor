import { notFound, redirect } from "next/navigation";
import { ensureUserBootstrapped } from "@/db/bootstrap";
import { getSingleDuaWithCategory, recordDuaRead } from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { AppShell } from "@/components/layout/app-shell";
import { DuaReaderClient } from "@/components/reading/dua-reader-client";

export default async function DuaReadingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const [{ profile, settings, prayerSettings }, dua] = await Promise.all([
    ensureUserBootstrapped(
      session.userId,
      session.email.split("@")[0] || "Reader"
    ),
    getSingleDuaWithCategory(session.userId, id),
  ]);

  if (!dua) {
    notFound();
  }

  await recordDuaRead(session.userId, dua.id);

  return (
    <AppShell
      userEmail={session.email}
      profile={profile}
      initialSettings={settings}
      prayerSettings={prayerSettings}
    >
      <DuaReaderClient
        userId={session.userId}
        initialDua={dua}
        initialSettings={settings}
      />
    </AppShell>
  );
}
