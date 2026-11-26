export type NavItem = {
  href: string;
  id: string;
  label: string;
  /** Shown in desktop nav bar */
  desktop?: boolean;
  /** Shown in mobile drawer */
  mobile?: boolean;
};

/** Same links as the HTML CV (Education only on mobile). */
export const navItems: NavItem[] = [
  { id: "about", href: "#about", label: "About", desktop: true, mobile: true },
  { id: "skills", href: "#skills", label: "Skills", desktop: true, mobile: true },
  {
    id: "experience",
    href: "#experience",
    label: "Experience",
    desktop: true,
    mobile: true,
  },
  { id: "projects", href: "#projects", label: "Projects", desktop: true, mobile: true },
  { id: "contact", href: "#contact", label: "Contact", desktop: true, mobile: true },
  {
    id: "education",
    href: "#education",
    label: "Education",
    desktop: false,
    mobile: true,
  },
];

export const desktopNav = navItems.filter((item) => item.desktop);
export const mobileNav = navItems.filter((item) => item.mobile);