import type { AnchorHTMLAttributes } from "react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { IconLeaf } from "@/components/icons/IconLeaf";

type BrandProps = {
  className?: string;
  href?: string;
  footer?: boolean;
} & Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "onClick">;

export function Brand({
  className,
  href = "#home",
  footer,
  onClick,
}: BrandProps) {
  return (
    <a
      className={cn("brand", footer && "brand--footer", className)}
      href={href}
      onClick={onClick}
    >
      <IconLeaf className="icon" />
      <span>{site.fullName}</span>
    </a>
  );
}