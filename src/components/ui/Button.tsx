import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

function buttonClasses(variant: Variant, className?: string) {
  return cn(
    "btn",
    variant === "primary" ? "btn--primary" : "btn--ghost",
    className,
  );
}

/**
 * One button style for the whole site.
 * Pass `href` → renders <a>. No `href` → renders <button>.
 */
export function Button(props: ButtonProps) {
  const { children, variant = "primary", className } = props;

  if ("href" in props && props.href !== undefined) {
    const { href, children: _c, variant: _v, className: _cl, ...linkRest } =
      props;
    return (
      <a className={buttonClasses(variant, className)} href={href} {...linkRest}>
        {children}
      </a>
    );
  }

  const {
    type = "button",
    children: _c2,
    variant: _v2,
    className: _cl2,
    ...buttonRest
  } = props as ButtonAsButton;
  return (
    <button
      className={buttonClasses(variant, className)}
      type={type}
      {...buttonRest}
    >
      {children}
    </button>
  );
}