import { NextResponse } from "next/server";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { categories, duas } from "@/db/schema";
import { DEFAULT_CATEGORIES } from "@/constants/defaults";
import {
  getPackTag,
  getStarterPackById,
  STARTER_PACKS,
} from "@/constants/starter-packs";
import { getSession } from "@/lib/auth/session";
import type { Category, Dua } from "@/types/database";

const packActionSchema = z.object({
  packId: z.enum(["rabbana", "sunnah", "ramadan"]),
});

function normalizeArabicKey(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = getDb();
    const userDuas = await db
      .select({
        arabic_text: duas.arabic_text,
        tags: duas.tags,
      })
      .from(duas)
      .where(eq(duas.user_id, session.userId));

    const existingArabic = new Set(
      userDuas.map((d) => normalizeArabicKey(d.arabic_text))
    );

    const packs = STARTER_PACKS.map((pack) => {
      const packTag = getPackTag(pack.id);
      const taggedCount = userDuas.filter((d) =>
        (d.tags ?? []).includes(packTag)
      ).length;
      const matchedCount = pack.duas.filter((seed) =>
        existingArabic.has(normalizeArabicKey(seed.arabic_text))
      ).length;

      return {
        id: pack.id,
        titleEn: pack.titleEn,
        titleBn: pack.titleBn,
        descriptionEn: pack.descriptionEn,
        descriptionBn: pack.descriptionBn,
        badgeEn: pack.badgeEn,
        badgeBn: pack.badgeBn,
        totalCount: pack.duas.length,
        importedCount: Math.max(taggedCount, matchedCount),
        taggedCount,
        previewTitles: pack.duas.slice(0, 4).map((d) => d.title),
      };
    });

    return NextResponse.json({ packs });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Could not load starter packs.",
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
    const parsed = packActionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please choose a valid starter pack." },
        { status: 400 }
      );
    }

    const pack = getStarterPackById(parsed.data.packId);
    if (!pack) {
      return NextResponse.json(
        { error: "Starter pack not found." },
        { status: 404 }
      );
    }

    const db = getDb();
    let userCats = (await db
      .select()
      .from(categories)
      .where(eq(categories.user_id, session.userId))) as Category[];

    // Ensure needed default categories exist if user had previously deleted one
    const catNames = new Set(userCats.map((c) => c.name));
    const missingDefaultSeeds = DEFAULT_CATEGORIES.filter(
      (def) =>
        !catNames.has(def.name) &&
        pack.duas.some((d) => d.categoryName === def.name)
    );
    if (missingDefaultSeeds.length > 0) {
      const insertedCats = await db
        .insert(categories)
        .values(
          missingDefaultSeeds.map((c) => ({
            user_id: session.userId,
            name: c.name,
            description: c.description,
            icon: c.icon,
            is_default: true,
          }))
        )
        .onConflictDoNothing()
        .returning();
      userCats = [...userCats, ...(insertedCats as Category[])];
    }

    const categoryByName = new Map(userCats.map((c) => [c.name, c]));
    const fallback = userCats[0] ?? null;

    const existingRows = await db
      .select({ arabic_text: duas.arabic_text })
      .from(duas)
      .where(eq(duas.user_id, session.userId));

    const existingArabic = new Set(
      existingRows.map((row) => normalizeArabicKey(row.arabic_text))
    );

    const packTag = getPackTag(pack.id);
    const pendingSeeds = pack.duas.filter(
      (seed) => !existingArabic.has(normalizeArabicKey(seed.arabic_text))
    );

    if (pendingSeeds.length === 0) {
      return NextResponse.json({
        importedCount: 0,
        skippedCount: pack.duas.length,
        duas: [],
      });
    }

    const inserted = await db
      .insert(duas)
      .values(
        pendingSeeds.map((seed) => {
          const cat = categoryByName.get(seed.categoryName) ?? fallback;
          const tags = Array.from(new Set([...seed.tags, packTag]));
          return {
            user_id: session.userId,
            category_id: cat?.id ?? null,
            title: seed.title,
            arabic_text: seed.arabic_text,
            bangla_pronunciation: seed.bangla_pronunciation,
            bangla_meaning: seed.bangla_meaning,
            english_translation: seed.english_translation,
            source_type: seed.source_type,
            source_reference: seed.source_reference,
            personal_notes: seed.personal_notes || null,
            tags,
            is_favorite: false,
            is_sample: false,
          };
        })
      )
      .returning();

    const byId = new Map(userCats.map((c) => [c.id, c]));
    const enriched: Dua[] = inserted.map((d) => ({
      ...(d as Dua),
      category: d.category_id ? (byId.get(d.category_id) ?? null) : null,
    }));

    return NextResponse.json(
      {
        importedCount: enriched.length,
        skippedCount: pack.duas.length - enriched.length,
        duas: enriched,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not import starter pack.",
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
    const parsed = packActionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please choose a valid starter pack." },
        { status: 400 }
      );
    }

    const packTag = getPackTag(parsed.data.packId);
    const db = getDb();
    const deleted = await db
      .delete(duas)
      .where(
        and(
          eq(duas.user_id, session.userId),
          sql`${packTag} = ANY(${duas.tags})`
        )
      )
      .returning({ id: duas.id });

    return NextResponse.json({
      success: true,
      removedIds: deleted.map((d) => d.id),
      removedCount: deleted.length,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not remove starter pack.",
      },
      { status: 500 }
    );
  }
}
