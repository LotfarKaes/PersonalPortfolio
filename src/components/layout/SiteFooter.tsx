import { Brand } from "@/components/brand/Brand";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <Container className="footer__inner">
        <Brand footer href="#home" />
        <p className="footer__note">
          © {year} {site.fullName} · Built with React, Tailwind CSS and TypeScript.
        </p>
      </Container>
    </footer>
  );
}