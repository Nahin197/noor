import { getUserTasbihData } from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { TasbihClient } from "@/components/tasbih/tasbih-client";

export default async function TasbihPage() {
  const session = await getSession();
  if (!session) return null;

  const { presets, sessions } = await getUserTasbihData(session.userId);

  return (
    <TasbihClient
      userId={session.userId}
      initialPresets={presets}
      initialSessions={sessions}
    />
  );
}
