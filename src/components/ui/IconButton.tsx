import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Common = {
  children: ReactNode;
  className?: string;
  small?: boolean;
};

type AsLink = Common &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Common> & { href: string };

type AsButton = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Common> & { href?: undefined };

export type IconButtonProps = AsLink | AsButton;

export function IconButton(props: IconButtonProps) {
  const { children, className, small } = props;
  const classes = cn("icon-btn", small && "icon-btn--sm", className);

  if ("href" in props && props.href) {
    const {
      href,
      children: _c,
      className: _cl,
      small: _s,
      ...rest
    } = props;
    return (
      <a className={classes} href={href} {...rest}>
        {children}
      </a>
    );
  }

  const {
    type = "button",
    children: _c2,
    className: _cl2,
    small: _s2,
    ...rest
  } = props as AsButton;

  return (
    <button className={classes} type={type} {...rest}>
      {children}
    </button>
  );
}