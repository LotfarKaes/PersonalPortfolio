import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";

type SectionProps = {
  id: string;
  children: ReactNode;
  /** Big faded number in the corner — same as data-num on the HTML site */
  sectionNumber?: string;
  /** Gray band background — same as .section--alt */
  alt?: boolean;
  className?: string;
};

export function Section({
  id,
  children,
  sectionNumber,
  alt,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("section", alt && "section--alt", className)}
      data-num={sectionNumber}
    >
      <Container>{children}</Container>
    </section>
  );
}