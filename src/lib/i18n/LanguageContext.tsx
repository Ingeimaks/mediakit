"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { en, type Translations } from "@/locales/en";
import { it } from "@/locales/it";

export type Language = "en" | "it";

const STORAGE_KEY = "language";
const DEFAULT_LANGUAGE: Language = "en";
const listeners = new Set<() => void>();
// Scelta della sessione corrente: vale anche quando localStorage non è disponibile.
let chosen: Language | null = null;

function readLanguage(): Language {
  if (chosen) return chosen;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "it" ? "it" : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // L'inglese è la lingua principale: è anche quella dell'HTML statico generato in build.
  const language = useSyncExternalStore(subscribe, readLanguage, () => DEFAULT_LANGUAGE);
  const t = language === "it" ? it : en;

  useEffect(() => {
    document.documentElement.lang = language;
    // Titolo e descrizione della home: le pagine legali mantengono i propri.
    if (/\/(privacy|termini)\/?$/.test(window.location.pathname)) return;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [language, t]);

  const setLanguage = (lang: Language) => {
    chosen = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage non disponibile: il cambio vale solo per la sessione corrente.
    }
    listeners.forEach((l) => l());
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
