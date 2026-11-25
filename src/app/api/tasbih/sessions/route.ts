import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { tasbihSessions } from "@/db/schema";
import { getSession } from "@/lib/auth/session";

const createSessionSchema = z.object({
  preset_id: z.string().uuid().nullable().optional(),
  dhikr_title: z.string().trim().min(1).max(100),
  arabic_text: z.string().trim().min(1).max(500),
  target_count: z.number().int().min(1).max(100000),
  current_count: z.number().int().min(0).max(1000000),
  is_completed: z.boolean().default(false),
  completed_at: z.string().nullable().optional(),
});

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createSessionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid session data." },
        { status: 400 }
      );
    }

    const db = getDb();
    const [created] = await db
      .insert(tasbihSessions)
      .values({
        ...parsed.data,
        preset_id: parsed.data.preset_id ?? null,
        completed_at: parsed.data.completed_at ?? null,
        user_id: session.userId,
      })
      .returning();

    return NextResponse.json({ session: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Could not save tasbih session.",
      },
      { status: 500 }
    );
  }
}
