import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  /** HTML tag if you need <section> inside — default is div */
  as?: "div" | "section" | "article" | "nav" | "header" | "footer";
};

export function Container({
  children,
  className,
  as: Tag = "div",
}: ContainerProps) {
  return <Tag className={cn("container", className)}>{children}</Tag>;
}