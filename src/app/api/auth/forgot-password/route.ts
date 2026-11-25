import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, getDatabaseEnv } from "@/db";
import { passwordResetTokens, users } from "@/db/schema";

const forgotSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
});

export async function POST(request: Request) {
  try {
    if (!getDatabaseEnv().isConfigured) {
      return NextResponse.json(
        { error: "DATABASE_URL is not configured yet." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const parsed = forgotSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid email." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const db = getDb();

    const [user] = await db
      .select({ id: users.id, email: users.email })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (user) {
      const rawToken = crypto.randomBytes(32).toString("hex");
      const tokenHash = crypto
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();

      await db.insert(passwordResetTokens).values({
        user_id: user.id,
        token_hash: tokenHash,
        expires_at: expiresAt,
      });

      const siteUrl =
        process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
      const resetUrl = `${siteUrl}/reset-password?token=${rawToken}`;

      const resendKey = process.env.RESEND_API_KEY;
      if (resendKey) {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.EMAIL_FROM || "Noor <onboarding@resend.dev>",
            to: [user.email],
            subject: "Reset your Noor password",
            html: `<p>Assalamu Alaikum,</p><p>Click the link below to reset your Noor password (valid for 1 hour):</p><p><a href="${resetUrl}">${resetUrl}</a></p>`,
          }),
        });
      } else {
        console.info(`[Noor Password Reset] ${user.email}: ${resetUrl}`);
      }
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not process password reset.",
      },
      { status: 500 }
    );
  }
}
