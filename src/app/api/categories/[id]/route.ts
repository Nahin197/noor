import { NextResponse } from "next/server";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { categories, duas } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { categorySchema } from "@/lib/validations/noor";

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
    return NextResponse.json({ error: "Invalid category ID" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "Invalid category data.",
        },
        { status: 400 }
      );
    }

    const db = getDb();
    const [updated] = await db
      .update(categories)
      .set(parsed.data)
      .where(
        and(eq(categories.id, id), eq(categories.user_id, session.userId))
      )
      .returning();

    if (!updated) {
      return NextResponse.json(
        { error: "Category not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ category: updated });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Could not update category.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) {
    return NextResponse.json({ error: "Invalid category ID" }, { status: 400 });
  }

  const { searchParams } = new URL(request.url);
  const reassignTo = searchParams.get("reassignTo");

  try {
    const db = getDb();
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(duas)
      .where(
        and(eq(duas.category_id, id), eq(duas.user_id, session.userId))
      );

    if ((count ?? 0) > 0) {
      if (!reassignTo || !z.string().uuid().safeParse(reassignTo).success) {
        return NextResponse.json(
          {
            error:
              "Category contains duas. Please select another category to reassign them first.",
          },
          { status: 400 }
        );
      }

      const [targetCat] = await db
        .select({ id: categories.id })
        .from(categories)
        .where(
          and(
            eq(categories.id, reassignTo),
            eq(categories.user_id, session.userId)
          )
        )
        .limit(1);

      if (!targetCat || targetCat.id === id) {
        return NextResponse.json(
          { error: "Invalid destination category." },
          { status: 400 }
        );
      }

      await db
        .update(duas)
        .set({ category_id: reassignTo })
        .where(
          and(eq(duas.category_id, id), eq(duas.user_id, session.userId))
        );
    }

    const [deleted] = await db
      .delete(categories)
      .where(
        and(eq(categories.id, id), eq(categories.user_id, session.userId))
      )
      .returning({ id: categories.id });

    if (!deleted) {
      return NextResponse.json(
        { error: "Category not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Could not delete category.",
      },
      { status: 500 }
    );
  }
}
