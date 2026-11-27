import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { pushSubscriptions } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { getVapidConfig, sendWebPushNotification } from "@/lib/push/web-push";

export async function POST() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const vapid = getVapidConfig();
  if (!vapid.configured) {
    return NextResponse.json(
      {
        error:
          "Server Web Push is not configured yet. Set NEXT_PUBLIC_VAPID_PUBLIC_KEY and VAPID_PRIVATE_KEY.",
      },
      { status: 503 }
    );
  }

  try {
    const db = getDb();
    const subs = await db
      .select()
      .from(pushSubscriptions)
      .where(eq(pushSubscriptions.user_id, session.userId));

    if (subs.length === 0) {
      return NextResponse.json(
        { error: "No registered browser push subscriptions for your account." },
        { status: 400 }
      );
    }

    let delivered = 0;
    for (const sub of subs) {
      const result = await sendWebPushNotification(sub, {
        title: "Noor — Web Push Active",
        body: "Background prayer and daily dua notifications are working on this device.",
        url: "/prayer-times",
        tag: "noor-push-test",
      });
      if (result.ok) {
        delivered += 1;
      } else if (result.expired) {
        await db
          .delete(pushSubscriptions)
          .where(eq(pushSubscriptions.id, sub.id));
      }
    }

    return NextResponse.json({ delivered, total: subs.length });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not send test notification.",
      },
      { status: 500 }
    );
  }
}
