"use client";

import * as React from "react";
import type { ThemePreference } from "@/types/database";

interface ThemeContextValue {
  theme: ThemePreference;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: ThemePreference) => void;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<ThemePreference>("system");
  const [resolvedTheme, setResolvedTheme] = React.useState<"light" | "dark">(
    "light"
  );

  const applyTheme = React.useCallback((next: ThemePreference) => {
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = next === "dark" || (next === "system" && prefersDark);
    setResolvedTheme(isDark ? "dark" : "light");

    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", isDark);
    }
  }, []);

  React.useEffect(() => {
    const syncInitial = () => {
      const stored = window.localStorage.getItem(
        "noor-theme"
      ) as ThemePreference | null;
      const initial: ThemePreference =
        stored === "light" || stored === "dark" || stored === "system"
          ? stored
          : "system";
      setThemeState(initial);
      applyTheme(initial);
    };

    const raf = window.requestAnimationFrame(syncInitial);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => {
      const curr =
        (window.localStorage.getItem("noor-theme") as ThemePreference) ||
        "system";
      if (curr === "system") applyTheme("system");
    };
    media.addEventListener("change", listener);
    return () => {
      window.cancelAnimationFrame(raf);
      media.removeEventListener("change", listener);
    };
  }, [applyTheme]);

  const setTheme = React.useCallback(
    (next: ThemePreference) => {
      setThemeState(next);
      if (typeof window !== "undefined") {
        window.localStorage.setItem("noor-theme", next);
      }
      applyTheme(next);
    },
    [applyTheme]
  );

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
