import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, getDatabaseEnv } from "@/db";
import { userSettings, users } from "@/db/schema";
import { ensureUserBootstrapped } from "@/db/bootstrap";
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  sessionCookieOptions,
} from "@/lib/auth/session";

const signupSchema = z.object({
  displayName: z.string().trim().min(1, "Name is required").max(80),
  email: z.string().trim().email("Please enter a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(128),
  language: z.enum(["bn", "en"]).optional(),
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
    const parsed = signupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid signup input." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const db = getDb();

    const [existing] = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const [created] = await db
      .insert(users)
      .values({
        email,
        password_hash: passwordHash,
      })
      .returning({ id: users.id, email: users.email });

    await ensureUserBootstrapped(created.id, parsed.data.displayName, true);

    if (parsed.data.language) {
      await db
        .update(userSettings)
        .set({ language: parsed.data.language })
        .where(eq(userSettings.user_id, created.id));
    }

    const token = await createSessionToken({
      userId: created.id,
      email: created.email,
    });

    const res = NextResponse.json({
      user: { id: created.id, email: created.email },
    });
    res.cookies.set(SESSION_COOKIE_NAME, token, sessionCookieOptions());
    return res;
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Could not create account.",
      },
      { status: 500 }
    );
  }
}
