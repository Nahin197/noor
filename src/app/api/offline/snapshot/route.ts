import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth/session";
import {
  getUserAdhkarHistory,
  getUserCategories,
  getUserDuasWithCategories,
  getUserProfileAndSettings,
  getUserTasbihData,
} from "@/db/queries";
import { getZonedClockParts } from "@/lib/prayer/aladhan";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [categories, duas, tasbihData, adhkarHistory, profileRes] =
      await Promise.all([
        getUserCategories(session.userId),
        getUserDuasWithCategories(session.userId),
        getUserTasbihData(session.userId),
        getUserAdhkarHistory(session.userId),
        getUserProfileAndSettings(session.userId),
      ]);

    const timezone = profileRes.settings?.timezone || "Asia/Dhaka";
    const { dateKey } = getZonedClockParts(new Date(), timezone);

    return NextResponse.json({
      userId: session.userId,
      categories,
      duas,
      tasbihPresets: tasbihData.presets,
      tasbihSessions: tasbihData.sessions,
      adhkarHistory: adhkarHistory.slice(0, 60),
      dateKey,
      timezone,
      syncedAt: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not build offline library snapshot.",
      },
      { status: 500 }
    );
  }
}
