"use client";

import * as React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form-controls";
import { cn } from "@/lib/utils/cn";

export default function ForgotPasswordPage() {
  const { lang, t } = useLanguage();
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Failed to send password reset link.");
        return;
      }
      setSent(true);
    } catch {
      setErrorMsg("Failed to send password reset email.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className={cn("text-center", lang === "bn" && "font-bengali")}>
        <h1 className="font-heading text-2xl font-semibold text-foreground">
          {t.auth.resetSentTitle}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          If an account exists for <strong>{email}</strong>, a password reset
          link has been generated.
        </p>
        <Link href="/login" className="mt-6 inline-block">
          <Button variant="outline">{t.auth.backToSignIn}</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className={cn(lang === "bn" && "font-bengali")}>
      <h1 className="font-heading text-2xl font-semibold text-foreground">
        {t.auth.resetTitle}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">{t.auth.resetSub}</p>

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
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? t.auth.sending : t.auth.sendResetBtn}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t.auth.rememberedPassword}{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          {t.auth.signInLink}
        </Link>
      </p>
    </div>
  );
}
