import type { MetadataRoute } from "next"
import { PAGES } from "@/lib/pages"
import { SITE_URL } from "@/lib/seo"

// Every indexable page (HOV-1224), each style's page included, from the one list in lib/pages.ts.
// The cart is not listed: it stays noindex. The date is fixed so the sitemap only changes when the
// pages do.
const LAST_MODIFIED = new Date("2026-12-03")

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: p.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${p.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: p.path === "/" ? 1 : 0.7,
  }))
}
