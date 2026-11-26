import { Brand } from "@/components/brand/Brand";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";
import { useI18n } from "@/i18n/I18nProvider";

export function SiteFooter() {
  const { copy } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <Container className="footer__inner">
        <Brand footer href="#home" />
        <p className="footer__note">
          © {year} {site.fullName} · {copy.footer}
        </p>
      </Container>
    </footer>
  );
}