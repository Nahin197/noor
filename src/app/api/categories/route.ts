import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { categories } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { categorySchema } from "@/lib/validations/noor";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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
    const [created] = await db
      .insert(categories)
      .values({
        ...parsed.data,
        user_id: session.userId,
        is_default: false,
      })
      .returning();

    return NextResponse.json({ category: created }, { status: 201 });
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Could not create category.";
    return NextResponse.json(
      {
        error: msg.includes("categories_user_name_unique")
          ? "A category with this name already exists."
          : msg,
      },
      { status: 400 }
    );
  }
}
