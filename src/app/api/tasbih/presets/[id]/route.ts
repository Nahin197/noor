import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { tasbihPresets } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { tasbihPresetSchema } from "@/lib/validations/noor";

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
    return NextResponse.json({ error: "Invalid preset ID" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = tasbihPresetSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid preset." },
        { status: 400 }
      );
    }

    const db = getDb();
    const [updated] = await db
      .update(tasbihPresets)
      .set(parsed.data)
      .where(
        and(
          eq(tasbihPresets.id, id),
          eq(tasbihPresets.user_id, session.userId)
        )
      )
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Preset not found." }, { status: 404 });
    }

    return NextResponse.json({ preset: updated });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Could not update preset.",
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
    return NextResponse.json({ error: "Invalid preset ID" }, { status: 400 });
  }

  try {
    const db = getDb();
    const [deleted] = await db
      .delete(tasbihPresets)
      .where(
        and(
          eq(tasbihPresets.id, id),
          eq(tasbihPresets.user_id, session.userId),
          eq(tasbihPresets.is_default, false)
        )
      )
      .returning({ id: tasbihPresets.id });

    if (!deleted) {
      return NextResponse.json(
        { error: "Custom preset not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Could not delete preset.",
      },
      { status: 500 }
    );
  }
}
