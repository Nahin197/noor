import Link from "next/link";
import { MoonStar } from "lucide-react";
import { LanguageToggle } from "@/components/ui/language-toggle";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="noor-arch-pattern min-h-screen flex flex-col items-center justify-center px-4 py-10">
      <div className="mb-8 flex w-full max-w-md items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <MoonStar className="h-5 w-5" />
          </div>
          <div>
            <span className="font-heading text-2xl font-semibold text-foreground">
              Noor
            </span>
            <p className="text-xs text-muted-foreground">
              Personal Dua Library
            </p>
          </div>
        </Link>
        <LanguageToggle />
      </div>
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-7 shadow-sm">
        {children}
      </div>
    </div>
  );
}
