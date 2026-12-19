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
import { site } from "@/config/site";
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

function setMetaContent(
  selector: string,
  attribute: "content" | "property",
  value: string,
) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attribute, value);
}

function DocumentEffects({ lang, copy }: { lang: Lang; copy: CopyPack }) {
  useEffect(() => {
    document.documentElement.lang = lang;

    const title = copy.meta.title;
    const description = copy.meta.description;
    const ogImage = new URL(site.profilePhoto, site.canonicalUrl).href;

    const titleEl = document.querySelector("title");
    if (titleEl) titleEl.textContent = title;

    setMetaContent('meta[name="description"]', "content", description);
    setMetaContent('meta[property="og:title"]', "content", title);
    setMetaContent('meta[property="og:description"]', "content", description);
    setMetaContent('meta[property="og:url"]', "content", site.canonicalUrl);
    setMetaContent('meta[property="og:image"]', "content", ogImage);
    setMetaContent('meta[name="twitter:title"]', "content", title);
    setMetaContent('meta[name="twitter:description"]', "content", description);
    setMetaContent('meta[name="twitter:image"]', "content", ogImage);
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