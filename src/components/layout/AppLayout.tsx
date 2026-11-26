import type { ReactNode } from "react";
import { SkipLink } from "@/components/layout/SkipLink";
import { SiteFooter } from "@/components/layout/SiteFooter";

type AppLayoutProps = {
  children: ReactNode;
};

/**
 * Wrapper for every page: skip link, main content area, footer.
 * The real header/nav arrives in Step 3.
 */
export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-dvh bg-bg text-ink font-body antialiased">
      <SkipLink />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}