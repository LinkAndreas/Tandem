import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n";
import { legalPath, legalSite, type LegalPage } from "@/lib/legal";

export const dynamic = "force-static";

const PAGES: LegalPage[] = ["versions", "privacy", "imprint"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${legalSite.url}/` },
    ...PAGES.flatMap((page) => LOCALES.map((locale) => ({ url: `${legalSite.url}${legalPath(page, locale)}` }))),
  ];
}
