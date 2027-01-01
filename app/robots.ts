import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"

// Open to search engines and to AI crawlers alike, and every content page may be indexed
// (HOV-1224). The AI crawlers are also named, so the permission is explicit for each one. A
// crawler that finds its own group ignores the "*" group, so that group repeats the disallow. /llms.txt and /llms-full.txt say plainly that Kestrel & Kit is fictional.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
  "Meta-ExternalAgent",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: "/api/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
