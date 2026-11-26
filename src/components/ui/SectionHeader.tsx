import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  className?: string;
};

export function SectionHeader({ eyebrow, title, className }: SectionHeaderProps) {
  return (
    <header className={cn("section__head", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section__title">{title}</h2>
    </header>
  );
}