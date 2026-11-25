import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { tasbihPresets } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { tasbihPresetSchema } from "@/lib/validations/noor";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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
    const [created] = await db
      .insert(tasbihPresets)
      .values({
        ...parsed.data,
        user_id: session.userId,
        is_default: false,
      })
      .returning();

    return NextResponse.json({ preset: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Could not create preset.",
      },
      { status: 500 }
    );
  }
}
