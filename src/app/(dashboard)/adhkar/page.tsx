import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { getUserAdhkarHistory, getUserProfileAndSettings } from "@/db/queries";
import { getZonedClockParts } from "@/lib/prayer/aladhan";
import { AdhkarClient } from "@/components/adhkar/adhkar-client";

export default async function AdhkarPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const [history, profileRes] = await Promise.all([
    getUserAdhkarHistory(session.userId),
    getUserProfileAndSettings(session.userId),
  ]);

  const timezone = profileRes.settings?.timezone || "Asia/Dhaka";
  const { dateKey } = getZonedClockParts(new Date(), timezone);

  return (
    <AdhkarClient
      userId={session.userId}
      initialHistory={history}
      initialDateKey={dateKey}
      timezone={timezone}
    />
  );
}
