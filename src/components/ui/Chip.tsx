import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ChipProps = {
  children: ReactNode;
  className?: string;
  /** Matches .chip--soft from the HTML site (used in About section) */
  soft?: boolean;
};

export function Chip({ children, className, soft }: ChipProps) {
  return (
    <li className={cn("chip", soft && "chip--soft", className)}>{children}</li>
  );
}

export function ChipList({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <ul className={cn("chips", className)}>{children}</ul>;
}