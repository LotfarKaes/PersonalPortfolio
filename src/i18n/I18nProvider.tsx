/**
 * Provides English/Swedish copy and persists the visitor's language choice.
 * Updates `<html lang>`, page title, and meta description when language changes.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { COPY, defaultLang, type CopyPack, type Lang } from "@/i18n/copy";

type I18nContextValue = {
  lang: Lang;
  copy: CopyPack;
  setLang: (lang: Lang) => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function readStoredLang(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "sv") return saved;
  } catch {
    /* private browsing */
  }
  return defaultLang;
}

function DocumentEffects({ lang, copy }: { lang: Lang; copy: CopyPack }) {
  useEffect(() => {
    document.documentElement.lang = lang;

    const titleEl = document.querySelector("title");
    const descEl = document.querySelector('meta[name="description"]');
    if (titleEl) titleEl.textContent = copy.meta.title;
    if (descEl) descEl.setAttribute("content", copy.meta.description);
  }, [lang, copy]);

  return null;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => readStoredLang());

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("lang", next);
    } catch {
      /* ignore */
    }
  }, []);

  const copy = COPY[lang];

  const value = useMemo(
    () => ({ lang, copy, setLang }),
    [lang, copy, setLang],
  );

  return (
    <I18nContext.Provider value={value}>
      <DocumentEffects lang={lang} copy={copy} />
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used inside <I18nProvider>");
  }
  return ctx;
}