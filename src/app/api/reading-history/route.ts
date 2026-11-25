import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { readingHistory } from "@/db/schema";
import { getSession } from "@/lib/auth/session";

export async function DELETE() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = getDb();
    await db
      .delete(readingHistory)
      .where(eq(readingHistory.user_id, session.userId));
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not clear reading history.",
      },
      { status: 500 }
    );
  }
}
