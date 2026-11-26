import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";

type SectionProps = {
  id: string;
  children: ReactNode;
  sectionNumber?: string;
  alt?: boolean;
  className?: string;
  containerClassName?: string;
  /** Decorative blobs etc. (e.g. contact section) */
  decor?: ReactNode;
};

export function Section({
  id,
  children,
  sectionNumber,
  alt,
  className,
  containerClassName,
  decor,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("section", alt && "section--alt", className)}
      data-num={sectionNumber}
    >
      {decor}
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}