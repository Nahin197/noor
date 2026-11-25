import crypto from "node:crypto";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { and, eq, gt, isNull } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { passwordResetTokens, users } from "@/db/schema";
import { getSession } from "@/lib/auth/session";

const resetSchema = z.object({
  token: z.string().trim().min(10).optional(),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(128),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = resetSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request." },
        { status: 400 }
      );
    }

    const db = getDb();
    const newHash = await bcrypt.hash(parsed.data.password, 12);

    // 1. Token-based reset flow (from forgot-password email)
    if (parsed.data.token) {
      const tokenHash = crypto
        .createHash("sha256")
        .update(parsed.data.token)
        .digest("hex");
      const nowIso = new Date().toISOString();

      const [record] = await db
        .select()
        .from(passwordResetTokens)
        .where(
          and(
            eq(passwordResetTokens.token_hash, tokenHash),
            isNull(passwordResetTokens.used_at),
            gt(passwordResetTokens.expires_at, nowIso)
          )
        )
        .limit(1);

      if (!record) {
        return NextResponse.json(
          { error: "This reset link is invalid or has expired." },
          { status: 400 }
        );
      }

      await db
        .update(users)
        .set({ password_hash: newHash })
        .where(eq(users.id, record.user_id));

      await db
        .update(passwordResetTokens)
        .set({ used_at: nowIso })
        .where(eq(passwordResetTokens.id, record.id));

      return NextResponse.json({ success: true });
    }

    // 2. Authenticated password change (from Settings)
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await db
      .update(users)
      .set({ password_hash: newHash })
      .where(eq(users.id, session.userId));

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Could not update password.",
      },
      { status: 500 }
    );
  }
}
