import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { categories, duas } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { importBackupSchema } from "@/lib/validations/noor";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const rawJson = await request.json();
    const parsed = importBackupSchema.safeParse(rawJson);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ??
            "Invalid Noor JSON backup format.",
        },
        { status: 400 }
      );
    }

    const db = getDb();
    const existingCats = await db
      .select()
      .from(categories)
      .where(eq(categories.user_id, session.userId));

    const categoryMap = new Map<string, string>(
      existingCats.map((c) => [c.name.toLowerCase(), c.id])
    );

    const neededNames = new Set<string>();
    for (const item of parsed.data.duas) {
      if (item.category_name) neededNames.add(item.category_name.trim());
    }

    for (const catName of neededNames) {
      if (!categoryMap.has(catName.toLowerCase())) {
        const meta = parsed.data.categories?.find(
          (c) => c.name.toLowerCase() === catName.toLowerCase()
        );
        const [createdCat] = await db
          .insert(categories)
          .values({
            user_id: session.userId,
            name: catName,
            description: meta?.description ?? null,
            icon: meta?.icon ?? "BookOpen",
            is_default: false,
          })
          .returning();
        if (createdCat) {
          categoryMap.set(catName.toLowerCase(), createdCat.id);
        }
      }
    }

    const fallbackCategoryId =
      categoryMap.get("personal duas") ?? existingCats[0]?.id ?? null;

    const rowsToInsert = parsed.data.duas.map((d) => ({
      user_id: session.userId,
      category_id:
        (d.category_name
          ? categoryMap.get(d.category_name.toLowerCase())
          : undefined) ?? fallbackCategoryId,
      title: d.title,
      arabic_text: d.arabic_text,
      bangla_pronunciation: d.bangla_pronunciation,
      bangla_meaning: d.bangla_meaning,
      english_translation: d.english_translation ?? null,
      source_type: d.source_type,
      source_reference: d.source_reference ?? null,
      personal_notes: d.personal_notes ?? null,
      tags: d.tags ?? [],
      is_favorite: d.is_favorite ?? false,
      is_sample: false,
    }));

    await db.insert(duas).values(rowsToInsert);
    return NextResponse.json({ imported: rowsToInsert.length });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Import failed." },
      { status: 500 }
    );
  }
}
