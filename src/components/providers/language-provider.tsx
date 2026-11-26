"use client";

import * as React from "react";
import { UI_TEXT, type AppLanguage } from "@/constants/i18n";

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  toggleLang: () => void;
  bindAccountLanguage: (accountLang: AppLanguage) => () => void;
  t: (typeof UI_TEXT)[AppLanguage];
}

const LanguageContext = React.createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<AppLanguage>("bn");
  const accountBoundRef = React.useRef(false);

  React.useEffect(() => {
    const syncStored = () => {
      if (accountBoundRef.current) return;
      const stored = window.localStorage.getItem("noor-language");
      if (stored === "en" || stored === "bn") {
        setLangState(stored);
        document.documentElement.lang = stored;
      } else {
        document.documentElement.lang = "bn";
      }
    };
    const raf = window.requestAnimationFrame(syncStored);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const applyLocalLanguage = React.useCallback((next: AppLanguage) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("noor-language", next);
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
  }, []);

  const bindAccountLanguage = React.useCallback(
    (accountLang: AppLanguage) => {
      accountBoundRef.current = true;
      applyLocalLanguage(accountLang);
      return () => {
        accountBoundRef.current = false;
      };
    },
    [applyLocalLanguage]
  );

  const setLang = React.useCallback(
    (next: AppLanguage) => {
      applyLocalLanguage(next);
      if (accountBoundRef.current && typeof window !== "undefined") {
        void fetch("/api/settings", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ language: next }),
        }).catch(() => {
          // Local choice remains active if offline
        });
      }
    },
    [applyLocalLanguage]
  );

  const toggleLang = React.useCallback(() => {
    setLang(lang === "bn" ? "en" : "bn");
  }, [lang, setLang]);

  const value = React.useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
      bindAccountLanguage,
      t: UI_TEXT[lang],
    }),
    [lang, setLang, toggleLang, bindAccountLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = React.useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
