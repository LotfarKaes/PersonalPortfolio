import { useUserNotice } from "@/components/feedback/UserNotice";
import { COPY, type Lang } from "@/i18n/copy";
import { cn } from "@/lib/cn";

type LanguageToggleProps = {
  className?: string;
  mobile?: boolean;
  activeLang?: Lang;
  ariaLabel?: string;
  onLangChange?: (lang: Lang) => void;
};

function FlagEn() {
  return (
    <svg className="lang-flag" viewBox="0 0 60 40" aria-hidden>
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="12" />
      <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

function FlagSv() {
  return (
    <svg className="lang-flag" viewBox="0 0 60 40" aria-hidden>
      <rect width="60" height="40" fill="#006AA7" />
      <rect x="16" width="8" height="40" fill="#FECC00" />
      <rect y="16" width="60" height="8" fill="#FECC00" />
    </svg>
  );
}

export function LanguageToggle({
  className,
  mobile,
  activeLang = "en",
  ariaLabel = "Choose language",
  onLangChange,
}: LanguageToggleProps) {
  const { showNotice } = useUserNotice();

  const pick = (lang: Lang) => {
    if (lang === activeLang) return;
    onLangChange?.(lang);
    showNotice(COPY[lang].notices.languageChanged);
  };

  return (
    <div
      className={cn("lang-toggle", mobile && "lang-toggle--mobile", className)}
      role="group"
      aria-label={ariaLabel}
    >
      <button
        type="button"
        className={cn("lang-toggle__btn", activeLang === "en" && "is-active")}
        aria-pressed={activeLang === "en"}
        onClick={() => pick("en")}
      >
        <FlagEn />
        <span>EN</span>
      </button>
      <button
        type="button"
        className={cn("lang-toggle__btn", activeLang === "sv" && "is-active")}
        aria-pressed={activeLang === "sv"}
        onClick={() => pick("sv")}
      >
        <FlagSv />
        <span>SV</span>
      </button>
    </div>
  );
}