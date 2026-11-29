import type { MetadataRoute } from "next";
import { SITE, PAGE_SLUGS } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...PAGE_SLUGS.map(s => `${s}/`)].map(p => ({ url: `${SITE.url}/${p}`, lastModified: new Date(), changeFrequency: "monthly", priority: p ? 0.8 : 1 }));
}
