import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { tasbihSessions } from "@/db/schema";
import { getSession } from "@/lib/auth/session";

const updateSessionSchema = z.object({
  preset_id: z.string().uuid().nullable().optional(),
  dhikr_title: z.string().trim().min(1).max(100).optional(),
  arabic_text: z.string().trim().min(1).max(500).optional(),
  target_count: z.number().int().min(1).max(100000).optional(),
  current_count: z.number().int().min(0).max(1000000).optional(),
  is_completed: z.boolean().optional(),
  completed_at: z.string().nullable().optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) {
    return NextResponse.json({ error: "Invalid session ID" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = updateSessionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid session data." },
        { status: 400 }
      );
    }

    const db = getDb();
    const [updated] = await db
      .update(tasbihSessions)
      .set(parsed.data)
      .where(
        and(
          eq(tasbihSessions.id, id),
          eq(tasbihSessions.user_id, session.userId)
        )
      )
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Session not found." }, { status: 404 });
    }

    return NextResponse.json({ session: updated });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not update tasbih session.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) {
    return NextResponse.json({ error: "Invalid session ID" }, { status: 400 });
  }

  try {
    const db = getDb();
    await db
      .delete(tasbihSessions)
      .where(
        and(
          eq(tasbihSessions.id, id),
          eq(tasbihSessions.user_id, session.userId)
        )
      );
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not delete tasbih session.",
      },
      { status: 500 }
    );
  }
}
