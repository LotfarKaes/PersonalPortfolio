import type { NavLabelKey } from "@/i18n/types";
import { SHOW_REFERENCES } from "@/config/referencesNav";

export type NavItem = {
  href: string;
  id: string;
  labelKey: NavLabelKey;
  desktop?: boolean;
  mobile?: boolean;
};

/** Same links as the HTML CV (Education only on mobile). */
export const navItems: NavItem[] = [
  { id: "about", href: "#about", labelKey: "about", desktop: true, mobile: true },
  {
    id: "skills",
    href: "#skills",
    labelKey: "skills",
    desktop: true,
    mobile: true,
  },
  {
    id: "experience",
    href: "#experience",
    labelKey: "experience",
    desktop: true,
    mobile: true,
  },
  {
    id: "projects",
    href: "#projects",
    labelKey: "projects",
    desktop: true,
    mobile: true,
  },
  {
    id: "services",
    href: "#services",
    labelKey: "services",
    desktop: true,
    mobile: true,
  },
  ...(SHOW_REFERENCES
    ? [
        {
          id: "references",
          href: "#references",
          labelKey: "references" as const,
          desktop: true,
          mobile: true,
        },
      ]
    : []),
  {
    id: "contact",
    href: "#contact",
    labelKey: "contact",
    desktop: true,
    mobile: true,
  },
  {
    id: "education",
    href: "#education",
    labelKey: "education",
    desktop: false,
    mobile: true,
  },
];

export const desktopNav = navItems.filter((item) => item.desktop);
export const mobileNav = navItems.filter((item) => item.mobile);