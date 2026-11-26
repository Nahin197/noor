import Link from "next/link";
import { MoonStar } from "lucide-react";
import { LanguageToggle } from "@/components/ui/language-toggle";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="noor-arch-pattern min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:py-10">
      <div className="mb-6 flex w-full max-w-md items-center justify-between gap-3 sm:mb-8">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm sm:h-11 sm:w-11">
            <MoonStar className="h-5 w-5" />
          </div>
          <div>
            <span className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
              Noor
            </span>
            <p className="text-[11px] text-muted-foreground sm:text-xs">
              Personal Dua Library
            </p>
          </div>
        </Link>
        <LanguageToggle compact />
      </div>
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
        {children}
      </div>
    </div>
  );
}
