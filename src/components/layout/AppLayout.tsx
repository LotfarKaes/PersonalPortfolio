import type { ReactNode } from "react";
import { BackToTop } from "@/components/layout/BackToTop";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { SiteFooter } from "@/components/layout/SiteFooter";

type AppLayoutProps = {
  children: ReactNode;
};

/** Page frame: skip link, sticky header, main, footer */
export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-dvh bg-bg text-ink font-body antialiased">
      <SkipLink />
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}