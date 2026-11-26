"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form-controls";
import { PasswordInput } from "@/components/ui/password-input";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils/cn";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { lang, t } = useLanguage();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Invalid email or password.");
        return;
      }

      toast({
        title: lang === "bn" ? "আসসালামু আলাইকুম!" : "Assalamu Alaikum!",
        description:
          lang === "bn"
            ? "আপনার নূর দোয়া লাইব্রেরিতে স্বাগতম।"
            : "Welcome back to your Noor Dua Library.",
        variant: "success",
      });
      router.push("/dashboard");
      router.refresh();
    } catch {
      setErrorMsg("Unable to sign in right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cn(lang === "bn" && "font-bengali")}>
      <h1 className="font-heading text-2xl font-semibold text-foreground">
        {t.auth.welcomeBack}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">{t.auth.signInSub}</p>

      {errorMsg && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
        >
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">{t.auth.email}</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">{t.auth.password}</Label>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-primary hover:underline"
            >
              {t.auth.forgotPassword}
            </Link>
          </div>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? t.auth.signingIn : t.auth.signInBtn}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t.auth.newToNoor}{" "}
        <Link
          href="/signup"
          className="font-medium text-primary hover:underline"
        >
          {t.auth.createAccountLink}
        </Link>
      </p>
    </div>
  );
}
