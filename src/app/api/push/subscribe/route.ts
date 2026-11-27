import { NextResponse } from "next/server";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { pushSubscriptions } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { pushSubscriptionSchema } from "@/lib/validations/noor";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = getDb();
    const [row] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(pushSubscriptions)
      .where(eq(pushSubscriptions.user_id, session.userId));

    return NextResponse.json({
      subscribedCount: row?.count ?? 0,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not check push subscriptions.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = pushSubscriptionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Invalid push subscription.",
        },
        { status: 400 }
      );
    }

    const db = getDb();
    const nowIso = new Date().toISOString();
    const userAgent = request.headers.get("user-agent") ?? null;

    await db
      .insert(pushSubscriptions)
      .values({
        user_id: session.userId,
        endpoint: parsed.data.endpoint,
        p256dh: parsed.data.keys.p256dh,
        auth: parsed.data.keys.auth,
        user_agent: userAgent,
        updated_at: nowIso,
      })
      .onConflictDoUpdate({
        target: pushSubscriptions.endpoint,
        set: {
          user_id: session.userId,
          p256dh: parsed.data.keys.p256dh,
          auth: parsed.data.keys.auth,
          user_agent: userAgent,
          updated_at: nowIso,
        },
      });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not save push subscription.",
      },
      { status: 500 }
    );
  }
}

const deleteSchema = z.object({
  endpoint: z.string().url().optional(),
});

export async function DELETE(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => ({}));
    const parsed = deleteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid unsubscribe payload." },
        { status: 400 }
      );
    }

    const db = getDb();
    if (parsed.data.endpoint) {
      await db
        .delete(pushSubscriptions)
        .where(
          and(
            eq(pushSubscriptions.user_id, session.userId),
            eq(pushSubscriptions.endpoint, parsed.data.endpoint)
          )
        );
    } else {
      await db
        .delete(pushSubscriptions)
        .where(eq(pushSubscriptions.user_id, session.userId));
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not remove push subscription.",
      },
      { status: 500 }
    );
  }
}
