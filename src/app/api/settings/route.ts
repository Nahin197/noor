import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { profiles, userSettings } from "@/db/schema";
import { getSession } from "@/lib/auth/session";
import { userSettingsSchema } from "@/lib/validations/noor";

const settingsUpdateSchema = userSettingsSchema.extend({
  display_name: z.string().trim().max(80).nullable().optional(),
});

export async function PATCH(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = settingsUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid settings." },
        { status: 400 }
      );
    }

    const { display_name, ...settingsPatch } = parsed.data;
    const db = getDb();

    if (display_name !== undefined) {
      await db
        .update(profiles)
        .set({ display_name: display_name || null })
        .where(eq(profiles.id, session.userId));
    }

    if (Object.keys(settingsPatch).length > 0) {
      await db
        .update(userSettings)
        .set(settingsPatch)
        .where(eq(userSettings.user_id, session.userId));
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Could not save settings.",
      },
      { status: 500 }
    );
  }
}
