import { NextResponse } from "next/server";
import { getVapidConfig } from "@/lib/push/web-push";

export async function GET() {
  const vapid = getVapidConfig();
  return NextResponse.json({
    configured: vapid.configured,
    publicKey: vapid.publicKey,
  });
}
