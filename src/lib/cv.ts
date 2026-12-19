import { site } from "@/config/site";
import type { Lang } from "@/i18n/copy";

/** PDF path and download filename for the active site language. */
export function cvDownloadForLang(lang: Lang): {
  href: string;
  download: string;
} {
  if (lang === "en") {
    return {
      href: site.cvPdfEn,
      download: site.cvDownloadNameEn,
    };
  }
  return {
    href: site.cvPdfSv,
    download: site.cvDownloadNameSv,
  };
}