import { redirect } from "next/navigation";
import { getDatabaseEnv } from "@/db";
import { getSession } from "@/lib/auth/session";
import { LandingClient } from "@/components/landing/landing-client";

export default async function LandingPage() {
  const { isConfigured } = getDatabaseEnv();

  if (isConfigured) {
    const session = await getSession();
    if (session) {
      redirect("/dashboard");
    }
  }

  return <LandingClient isConfigured={isConfigured} />;
}
