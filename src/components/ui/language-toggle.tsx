"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils/cn";

export function LanguageToggle({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Switch language between Bangla and English"
      className={cn(
        "inline-flex items-center rounded-xl border border-border bg-card-soft p-0.5 text-xs font-medium",
        className
      )}
    >
      {!compact && (
        <span className="hidden items-center px-2 text-muted-foreground sm:inline-flex">
          <Languages className="h-3.5 w-3.5" />
        </span>
      )}
      <button
        type="button"
        onClick={() => setLang("bn")}
        aria-pressed={lang === "bn"}
        className={cn(
          "font-bengali rounded-lg px-2.5 py-1 transition-colors cursor-pointer",
          lang === "bn"
            ? "bg-primary text-primary-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={cn(
          "rounded-lg px-2.5 py-1 transition-colors cursor-pointer",
          lang === "en"
            ? "bg-primary text-primary-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        EN
      </button>
    </div>
  );
}
