import { getUserReadingHistory } from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { RecentlyReadClient } from "@/components/duas/recently-read-client";

export default async function RecentlyReadPage() {
  const session = await getSession();
  if (!session) return null;

  const history = await getUserReadingHistory(session.userId);

  return <RecentlyReadClient initialHistory={history} />;
}
