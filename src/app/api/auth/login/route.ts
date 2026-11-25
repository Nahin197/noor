import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, getDatabaseEnv } from "@/db";
import { users } from "@/db/schema";
import { ensureUserBootstrapped } from "@/db/bootstrap";
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  sessionCookieOptions,
} from "@/lib/auth/session";

const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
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
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid credentials." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const db = getDb();

    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const valid = await bcrypt.compare(parsed.data.password, user.password_hash);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    await ensureUserBootstrapped(user.id, email.split("@")[0] || "Reader");

    const token = await createSessionToken({
      userId: user.id,
      email: user.email,
    });

    const res = NextResponse.json({
      user: { id: user.id, email: user.email },
    });
    res.cookies.set(SESSION_COOKIE_NAME, token, sessionCookieOptions());
    return res;
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Could not sign in.",
      },
      { status: 500 }
    );
  }
}
