import { IconArrowUp } from "@/components/icons/IconArrowUp";
import { useBackToTop } from "@/hooks/useBackToTop";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/cn";

export function BackToTop() {
  const { copy } = useI18n();
  const visible = useBackToTop();

  const scrollUp = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className={cn("to-top", visible && "show")}
      aria-label={copy.toTop}
      onClick={scrollUp}
    >
      <IconArrowUp />
    </button>
  );
}