import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  eyebrow: string;
  title?: ReactNode;
  /** Section titles with <em> from i18n copy */
  titleHtml?: string;
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  titleHtml,
  className,
}: SectionHeaderProps) {
  return (
    <header className={cn("section__head", className)}>
      <p className="eyebrow">{eyebrow}</p>
      {titleHtml ? (
        <h2
          className="section__title"
          dangerouslySetInnerHTML={{ __html: titleHtml }}
        />
      ) : (
        <h2 className="section__title">{title}</h2>
      )}
    </header>
  );
}