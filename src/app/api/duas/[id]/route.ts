import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { categories, duas } from "@/db/schema";
import { getSingleDuaWithCategory } from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { duaSchema } from "@/lib/validations/noor";

const partialDuaSchema = duaSchema.partial();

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
    return NextResponse.json({ error: "Invalid dua ID" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = partialDuaSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid update payload." },
        { status: 400 }
      );
    }

    const db = getDb();
    if (parsed.data.category_id) {
      const [ownedCat] = await db
        .select({ id: categories.id })
        .from(categories)
        .where(
          and(
            eq(categories.id, parsed.data.category_id),
            eq(categories.user_id, session.userId)
          )
        )
        .limit(1);
      if (!ownedCat) {
        return NextResponse.json(
          { error: "Selected category not found." },
          { status: 404 }
        );
      }
    }

    const [updated] = await db
      .update(duas)
      .set(parsed.data)
      .where(and(eq(duas.id, id), eq(duas.user_id, session.userId)))
      .returning({ id: duas.id });

    if (!updated) {
      return NextResponse.json({ error: "Dua not found." }, { status: 404 });
    }

    const full = await getSingleDuaWithCategory(session.userId, updated.id);
    return NextResponse.json({ dua: full });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not update dua." },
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
    return NextResponse.json({ error: "Invalid dua ID" }, { status: 400 });
  }

  try {
    const db = getDb();
    const [deleted] = await db
      .delete(duas)
      .where(and(eq(duas.id, id), eq(duas.user_id, session.userId)))
      .returning({ id: duas.id });

    if (!deleted) {
      return NextResponse.json({ error: "Dua not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not delete dua." },
      { status: 500 }
    );
  }
}
