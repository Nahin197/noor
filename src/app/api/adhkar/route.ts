import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { ADHKAR_CATALOG } from "@/constants/adhkar";
import { getDb } from "@/db";
import { getUserAdhkarHistory } from "@/db/queries";
import { adhkarProgress } from "@/db/schema";
import { computeAdhkarStats } from "@/lib/adhkar/streaks";
import { getSession } from "@/lib/auth/session";
import { adhkarRoutineSchema, adhkarUpdateSchema } from "@/lib/validations/noor";
import type { AdhkarProgressRecord } from "@/types/database";

const resetRoutineSchema = z.object({
  date_key: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),
  routine: adhkarRoutineSchema,
});

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const todayDateKey =
      searchParams.get("date") && /^\d{4}-\d{2}-\d{2}$/.test(searchParams.get("date")!)
        ? searchParams.get("date")!
        : new Date().toISOString().slice(0, 10);

    const history = await getUserAdhkarHistory(session.userId);
    const stats = computeAdhkarStats(history, todayDateKey);
    const todayRows = history.filter((r) => r.date_key === todayDateKey);

    return NextResponse.json({
      date_key: todayDateKey,
      progress: todayRows,
      stats,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not load Adhkar progress.",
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
    const parsed = adhkarUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid Adhkar payload." },
        { status: 400 }
      );
    }

    const { date_key, routine, item_key, action } = parsed.data;
    const catalogItem = ADHKAR_CATALOG.find(
      (item) => item.key === item_key && item.routine === routine
    );
    if (!catalogItem) {
      return NextResponse.json(
        { error: "Unknown Adhkar item." },
        { status: 404 }
      );
    }

    const db = getDb();
    const [existing] = await db
      .select()
      .from(adhkarProgress)
      .where(
        and(
          eq(adhkarProgress.user_id, session.userId),
          eq(adhkarProgress.date_key, date_key),
          eq(adhkarProgress.item_key, item_key)
        )
      )
      .limit(1);

    const prevCount = existing?.current_count ?? 0;
    let nextCount = prevCount;
    if (action === "increment") {
      nextCount = Math.min(catalogItem.targetCount, prevCount + 1);
    } else if (action === "decrement") {
      nextCount = Math.max(0, prevCount - 1);
    } else if (action === "complete") {
      nextCount = catalogItem.targetCount;
    } else if (action === "reset") {
      nextCount = 0;
    }

    const nowIso = new Date().toISOString();
    const completedAt =
      nextCount >= catalogItem.targetCount ? existing?.completed_at ?? nowIso : null;

    const [saved] = await db
      .insert(adhkarProgress)
      .values({
        user_id: session.userId,
        date_key,
        routine,
        item_key,
        current_count: nextCount,
        target_count: catalogItem.targetCount,
        completed_at: completedAt,
        updated_at: nowIso,
      })
      .onConflictDoUpdate({
        target: [
          adhkarProgress.user_id,
          adhkarProgress.date_key,
          adhkarProgress.item_key,
        ],
        set: {
          current_count: nextCount,
          target_count: catalogItem.targetCount,
          completed_at: completedAt,
          updated_at: nowIso,
        },
      })
      .returning();

    const history = (await db
      .select()
      .from(adhkarProgress)
      .where(eq(adhkarProgress.user_id, session.userId))) as AdhkarProgressRecord[];

    const stats = computeAdhkarStats(history, date_key);

    return NextResponse.json({
      record: saved,
      stats,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not save Adhkar progress.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = resetRoutineSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid reset request." },
        { status: 400 }
      );
    }

    const db = getDb();
    await db
      .delete(adhkarProgress)
      .where(
        and(
          eq(adhkarProgress.user_id, session.userId),
          eq(adhkarProgress.date_key, parsed.data.date_key),
          eq(adhkarProgress.routine, parsed.data.routine)
        )
      );

    const history = (await db
      .select()
      .from(adhkarProgress)
      .where(eq(adhkarProgress.user_id, session.userId))) as AdhkarProgressRecord[];

    const stats = computeAdhkarStats(history, parsed.data.date_key);

    return NextResponse.json({ success: true, stats });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Could not reset routine.",
      },
      { status: 500 }
    );
  }
}
