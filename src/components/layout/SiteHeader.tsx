/**
 * Sticky site header: brand, section links, language/theme toggles,
 * and a responsive mobile menu (burger) below 860px viewport width.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Brand } from "@/components/brand/Brand";
import { IconArrowRight } from "@/components/icons/IconArrowRight";
import { LanguageToggle } from "@/components/navigation/LanguageToggle";
import { ThemeToggle } from "@/components/navigation/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { desktopNav, mobileNav, navItems } from "@/config/navigation";
import { getBookingHref } from "@/lib/booking";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const { lang, copy, setLang } = useI18n();
  const scrolled = useScrollHeader();
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionIds = useMemo(
    () => ["home", ...navItems.map((n) => n.id)],
    [],
  );
  const activeId = useActiveSection(sectionIds);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  const toggleMenu = () => {
    setMenuOpen((open) => !open);
  };

  const linkClass = (id: string) =>
    cn("nav__link", activeId === id && "active");

  return (
    <header
      className={cn(
        "site-header",
        scrolled && "scrolled",
        menuOpen && "menu-open",
      )}
    >
      <nav className="nav container" aria-label={copy.nav.label}>
        <Brand href="#home" onClick={closeMenu} />

        <ul className="nav__links">
          {desktopNav.map((item) => (
            <li key={item.id}>
              <a className={linkClass(item.id)} href={item.href}>
                {copy.nav[item.labelKey]}
              </a>
            </li>
          ))}
          <li className="nav__lang-item">
            <LanguageToggle
              ariaLabel={copy.lang.group}
              activeLang={lang}
              onLangChange={setLang}
            />
          </li>
        </ul>

        <div className="nav__actions">
          <LanguageToggle
            mobile
            ariaLabel={copy.lang.group}
            activeLang={lang}
            onLangChange={setLang}
          />
          <ThemeToggle />
          <button
            className="icon-btn nav__burger"
            type="button"
            aria-label={menuOpen ? copy.menu.close : copy.menu.open}
            aria-expanded={menuOpen}
            aria-controls="mobileMenu"
            onClick={toggleMenu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className="mobile-menu" id="mobileMenu">
        {mobileNav.map((item) => (
          <a
            key={item.id}
            className="mobile-menu__link"
            href={item.href}
            onClick={closeMenu}
          >
            {copy.nav[item.labelKey]}
          </a>
        ))}
        <div className="mobile-menu__foot">
          <Button className="w-full justify-center" href={getBookingHref()}>
            {copy.menu.cta}
            <IconArrowRight />
          </Button>
        </div>
      </div>
    </header>
  );
}