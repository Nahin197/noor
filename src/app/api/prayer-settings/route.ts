import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { prayerSettings } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { prayerSettingsSchema } from "@/lib/validations/noor";

export async function PATCH(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = prayerSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Invalid prayer settings.",
        },
        { status: 400 }
      );
    }

    const db = getDb();
    await db
      .update(prayerSettings)
      .set(parsed.data)
      .where(eq(prayerSettings.user_id, session.userId));

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not save prayer settings.",
      },
      { status: 500 }
    );
  }
}
