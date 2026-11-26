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

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { lang, t } = useLanguage();

  const [displayName, setDisplayName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName: displayName.trim(),
          email: email.trim(),
          password,
          language: lang,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Could not create account.");
        return;
      }

      toast({
        title: lang === "bn" ? "আসসালামু আলাইকুম!" : "Assalamu Alaikum!",
        description:
          lang === "bn"
            ? "আপনার ব্যক্তিগত নূর লাইব্রেরি প্রস্তুত।"
            : "Your personal Noor library is ready.",
        variant: "success",
      });
      router.push("/dashboard");
      router.refresh();
    } catch {
      setErrorMsg("Could not create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cn(lang === "bn" && "font-bengali")}>
      <h1 className="font-heading text-2xl font-semibold text-foreground">
        {t.auth.createSanctuary}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">{t.auth.signUpSub}</p>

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
          <Label htmlFor="displayName">{t.auth.yourName}</Label>
          <Input
            id="displayName"
            type="text"
            required
            placeholder="e.g., Abdullah"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />
        </div>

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
          <Label htmlFor="password">{t.auth.password}</Label>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            required
            placeholder="Minimum 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="confirmPassword">{t.auth.confirmPassword}</Label>
          <PasswordInput
            id="confirmPassword"
            autoComplete="new-password"
            required
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? t.auth.creatingAccount : t.auth.createAccountBtn}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t.auth.alreadyHaveAccount}{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          {t.auth.signInLink}
        </Link>
      </p>
    </div>
  );
}
