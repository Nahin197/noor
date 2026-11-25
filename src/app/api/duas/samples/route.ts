import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { categories, duas } from "@/db/schema";
import { AUTHENTIC_SAMPLE_DUAS } from "@/constants/defaults";
import { getSession } from "@/lib/auth/session";
import type { Category, Dua } from "@/types/database";

export async function POST() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = getDb();
    const userCats = (await db
      .select()
      .from(categories)
      .where(eq(categories.user_id, session.userId))) as Category[];

    const categoryByName = new Map(userCats.map((c) => [c.name, c]));
    const fallback = userCats[0] ?? null;

    const rowsToInsert = AUTHENTIC_SAMPLE_DUAS.map((sample) => {
      const cat = categoryByName.get(sample.categoryName) ?? fallback;
      return {
        user_id: session.userId,
        category_id: cat?.id ?? null,
        title: sample.title,
        arabic_text: sample.arabic_text,
        bangla_pronunciation: sample.bangla_pronunciation,
        bangla_meaning: sample.bangla_meaning,
        english_translation: sample.english_translation,
        source_type: sample.source_type,
        source_reference: sample.source_reference,
        personal_notes: sample.personal_notes,
        tags: sample.tags,
        is_favorite: false,
        is_sample: true,
      };
    });

    const inserted = await db.insert(duas).values(rowsToInsert).returning();
    const byId = new Map(userCats.map((c) => [c.id, c]));
    const enriched: Dua[] = inserted.map((d) => ({
      ...(d as Dua),
      category: d.category_id ? byId.get(d.category_id) ?? null : null,
    }));

    return NextResponse.json({ duas: enriched }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Could not load sample duas.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = getDb();
    await db
      .delete(duas)
      .where(and(eq(duas.user_id, session.userId), eq(duas.is_sample, true)));
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not remove sample duas.",
      },
      { status: 500 }
    );
  }
}
