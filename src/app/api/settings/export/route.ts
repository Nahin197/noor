import { NextResponse } from "next/server";
import { getUserCategories, getUserDuasWithCategories } from "@/db/queries";
import { getSession } from "@/lib/auth/session";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [duasList, catsList] = await Promise.all([
      getUserDuasWithCategories(session.userId),
      getUserCategories(session.userId),
    ]);

    return NextResponse.json({
      version: 1,
      exported_at: new Date().toISOString(),
      categories: catsList.map((c) => ({
        name: c.name,
        description: c.description,
        icon: c.icon,
      })),
      duas: duasList.map((d) => ({
        title: d.title,
        arabic_text: d.arabic_text,
        bangla_pronunciation: d.bangla_pronunciation,
        bangla_meaning: d.bangla_meaning,
        english_translation: d.english_translation,
        category_name: d.category?.name ?? "Personal Duas",
        source_type: d.source_type,
        source_reference: d.source_reference,
        personal_notes: d.personal_notes,
        tags: d.tags ?? [],
        is_favorite: d.is_favorite,
      })),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Export failed." },
      { status: 500 }
    );
  }
}
