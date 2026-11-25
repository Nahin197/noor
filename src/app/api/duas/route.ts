import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { categories, duas } from "@/db/schema";
import { getSingleDuaWithCategory } from "@/db/queries";
import { getSession } from "@/lib/auth/session";
import { duaSchema } from "@/lib/validations/noor";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = duaSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid dua payload." },
        { status: 400 }
      );
    }

    const db = getDb();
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

    const [created] = await db
      .insert(duas)
      .values({
        ...parsed.data,
        user_id: session.userId,
        is_sample: false,
      })
      .returning({ id: duas.id });

    const full = await getSingleDuaWithCategory(session.userId, created.id);
    return NextResponse.json({ dua: full }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not create dua." },
      { status: 500 }
    );
  }
}
