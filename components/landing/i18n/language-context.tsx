"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translations, type Lang } from "./translations";

const STORAGE_KEY = "guille-lang";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: typeof translations.es;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // El primer render es siempre "es" (SSR-safe, evita hydration mismatch);
  // un effect aplica el idioma persistido tras el montaje.
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "es" || stored === "en") setLangState(stored);
    } catch {
      // localStorage no disponible: se mantiene "es"
    }
  }, []);

  // Sincroniza <title> y <html lang> con el idioma activo.
  // El <title> del stream RSC puede llegar tras la hidratación y pisar el valor,
  // así que se re-afirma diferido.
  useEffect(() => {
    const apply = () => {
      document.title = translations[lang].metadata.title;
      document.documentElement.lang = lang;
    };
    apply();
    const id = window.setTimeout(apply, 400);
    return () => window.clearTimeout(id);
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // sin persistencia disponible: solo cambia en memoria
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang debe usarse dentro de <LanguageProvider>");
  return ctx;
}
