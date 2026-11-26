import { useCallback, useMemo, useState } from "react";
import { Brand } from "@/components/brand/Brand";
import { IconArrowRight } from "@/components/icons/IconArrowRight";
import { LanguageToggle } from "@/components/navigation/LanguageToggle";
import { ThemeToggle } from "@/components/navigation/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { desktopNav, mobileNav, navItems } from "@/config/navigation";
import { site } from "@/config/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const scrolled = useScrollHeader();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<"en" | "sv">("en");

  const sectionIds = useMemo(
    () => ["home", ...navItems.map((n) => n.id)],
    [],
  );
  const activeId = useActiveSection(sectionIds);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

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
      <nav className="nav container" aria-label="Main navigation">
        <Brand href="#home" onClick={closeMenu} />

        <ul className="nav__links">
          {desktopNav.map((item) => (
            <li key={item.id}>
              <a className={linkClass(item.id)} href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
          <li className="nav__lang-item">
            <LanguageToggle activeLang={lang} onLangChange={setLang} />
          </li>
        </ul>

        <div className="nav__actions">
          <LanguageToggle mobile activeLang={lang} onLangChange={setLang} />
          <ThemeToggle />
          <button
            className="icon-btn nav__burger"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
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
            {item.label}
          </a>
        ))}
        <div className="mobile-menu__foot">
          <Button className="w-full justify-center" href={`mailto:${site.email}`}>
            Get in touch
            <IconArrowRight />
          </Button>
        </div>
      </div>
    </header>
  );
}