// What this site says about itself to search engines and to language models.
//
// Kestrel & Kit is invented, so nothing here describes it as a business: no Store, no
// address, no phone, no offers. (A product's own page carries a Product node since HOV-1383.) Every page is a HoverBot demonstration, and that is what
// the titles, the descriptions and the structured data all name.

export const SITE_URL = "https://hoverbot-demo-ck.vercel.app"
export const HUB_URL = "https://demo.hoverbot.ai"
export const HOVERBOT_URL = "https://www.hoverbot.ai"

export const SITE_NAME = "Kestrel & Kit Collectibles (HoverBot demo)"

export const SITE_TITLE = "AI Chatbot Demo for Collectibles: Kestrel & Kit | HoverBot"

export const SITE_DESCRIPTION =
  "Kestrel & Kit is a fictional collectibles shop built to demo a HoverBot AI assistant. Ask about pre-order deposits, allocation cuts or restocks."

// The site-wide graph, emitted once by app/layout.tsx on every page: the demo site, the product it
// demonstrates and HoverBot as publisher. Each page adds its own WebPage and BreadcrumbList with
// pageJsonLd below (HOV-1224), so the page node is never the home page's on an inner page.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${HOVERBOT_URL}/#organization` },
      isPartOf: { "@type": "WebSite", "@id": `${HUB_URL}/#website`, url: `${HUB_URL}/`, name: "HoverBot Demo" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${HOVERBOT_URL}/#product`,
      name: "HoverBot",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: HOVERBOT_URL,
      description:
        "HoverBot is an AI chatbot platform that answers customer questions from a company's own catalog, policies, and documentation.",
      publisher: { "@id": `${HOVERBOT_URL}/#organization` },
    },
    {
      // The same node the demo hub emits (HOV-1374): a publisher with only a name and a url reads
      // as an incomplete Organization to crawlers. The logo is the press kit's mark.
      "@type": "Organization",
      "@id": `${HOVERBOT_URL}/#organization`,
      name: "HoverBot",
      url: HOVERBOT_URL,
      description:
        "HoverBot is an AI chatbot platform that answers customer questions from a company's own catalog, policies, and documentation.",
      logo: {
        "@type": "ImageObject",
        "@id": `${HOVERBOT_URL}/#logo`,
        url: `${HOVERBOT_URL}/press/hoverbot-mark.png`,
        width: 1024,
        height: 1024,
        caption: "HoverBot logo",
      },
      sameAs: ["https://twitter.com/hoverbotai", "https://www.linkedin.com/company/hoverbotai/"],
    },
  ],
}

export type PageType = "WebPage" | "CollectionPage" | "ItemPage" | "FAQPage"

// One page's structured data: the page itself, typed for what it is, and its breadcrumb trail.
// A product's own page also carries a Product node since HOV-1383 (Vitaly, 2026-12-12: "Allow Product
// schema"), which replaces the "never Product" rule of HOV-63 and HOV-1224. Its description must say
// the shop is fictional, and it never carries an Offer, a rating, a review or a Store: nothing in the
// markup says the product can be bought (scripts/verify-fiction-disclosure.mjs).
export function pageJsonLd(p: {
  path: string
  name: string
  description: string
  type: PageType
  crumbs: { name: string; path: string }[]
  faq?: { q: string; a: string }[]
  product?: { name: string; description: string; image: string; category: string }
}) {
  const url = `${SITE_URL}${p.path === "/" ? "/" : p.path}`
  const page: Record<string, unknown> = {
    "@type": p.type,
    "@id": `${url}#webpage`,
    url,
    name: p.name,
    description: p.description,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${HOVERBOT_URL}/#product` },
    publisher: { "@id": `${HOVERBOT_URL}/#organization` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  }
  if (p.faq) {
    page.mainEntity = p.faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } }))
  }
  const graph: Record<string, unknown>[] = [page]
  if (p.product) {
    if (!/fictional/i.test(p.product.description)) {
      throw new Error(`${p.path}: the Product description no longer says the shop is fictional`)
    }
    page.mainEntity = { "@id": `${url}#product` }
    graph.push({
      "@type": "Product",
      "@id": `${url}#product`,
      url,
      name: p.product.name,
      description: p.product.description,
      image: `${SITE_URL}${p.product.image}`,
      category: p.product.category,
      brand: { "@type": "Brand", name: SITE_NAME },
    })
  }
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...graph,
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: p.crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: `${SITE_URL}${c.path === "/" ? "/" : c.path}`,
        })),
      },
    ],
  }
}

// Search snippet limits (HOV-1224): a title over 60 characters or a description outside 70 to 160
// is cut or rewritten by search engines. lib/pages.ts checks every indexable page against these
// when the site builds, and scripts/verify-fiction-disclosure.mjs checks the typed titles.
export const TITLE_MAX = 60
export const DESCRIPTION_MIN = 70
export const DESCRIPTION_MAX = 160

export function assertSnippet(where: string, title: string, description: string) {
  if (title.length > TITLE_MAX) throw new Error(`${where}: title is ${title.length} characters, over ${TITLE_MAX}: ${title}`)
  if (description.length < DESCRIPTION_MIN || description.length > DESCRIPTION_MAX) {
    throw new Error(`${where}: description is ${description.length} characters, not ${DESCRIPTION_MIN} to ${DESCRIPTION_MAX}: ${description}`)
  }
  if (!/fictional/i.test(description)) throw new Error(`${where}: description no longer says the company is fictional`)
}

// The share image of every page (Open Graph and X): the site's own picture, the same on each page.
export const OG_IMAGE = { url: "/img/og-kestrel.svg", width: 1200, height: 630, alt: "Kestrel & Kit Collectibles, a fictional collectibles shop built as a HoverBot demo" }
