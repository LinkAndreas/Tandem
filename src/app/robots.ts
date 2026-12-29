import type { MetadataRoute } from "next";
import { legalSite } from "@/lib/legal";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${legalSite.url}/sitemap.xml` };
}
