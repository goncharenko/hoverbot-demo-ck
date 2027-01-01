import type { Metadata } from "next"
import { PRODUCTS } from "@/lib/catalogue"
import { INFO_PAGES } from "@/lib/content"
import { assertSnippet, pageJsonLd, type PageType, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, OG_IMAGE } from "@/lib/seo"

// Every indexable page of the site, in one list (HOV-1224 pattern from demo14). The sitemap, each
// page's canonical and description, its structured data and /llms-full.txt all read from here.
// Every description says Kestrel & Kit is fictional, because each page can be a search result.

export interface PageInfo {
  path: string
  name: string
  title?: string
  description: string
  type: PageType
  parent?: string
}

export const PAGES: PageInfo[] = [
  { path: "/", name: "Home", description: SITE_DESCRIPTION, type: "WebPage" },
  {
    path: "/products",
    name: "Products",
    title: "Products | Kestrel & Kit (HoverBot demo)",
    description: "The five invented products of Kestrel & Kit, a fictional collectibles shop built to demo a HoverBot AI assistant: prices and availability.",
    type: "CollectionPage",
    parent: "/",
  },
  ...PRODUCTS.map((p): PageInfo => ({
    path: `/products/${p.id}`,
    name: p.name,
    title: `${p.name} | Kestrel & Kit (demo)`,
    description: `The ${p.name} from Kestrel & Kit, a fictional collectibles shop in a HoverBot AI chatbot demo: price and availability.`.slice(0, 160),
    type: "ItemPage",
    parent: "/products",
  })),
  ...INFO_PAGES.map((i): PageInfo => ({
    path: i.path,
    name: i.name,
    title: i.title_tag,
    description: i.description,
    type: "WebPage",
    parent: "/",
  })),
]

for (const p of PAGES) assertSnippet(p.path, p.title ?? SITE_TITLE, p.description)

export function pageInfo(path: string): PageInfo {
  const p = PAGES.find((x) => x.path === path)
  if (!p) throw new Error(`lib/pages.ts has no page ${path}`)
  return p
}

export function pageMetadata(path: string): Metadata {
  const p = pageInfo(path)
  const title = p.title ?? SITE_TITLE
  return {
    ...(p.title ? { title: p.title } : {}),
    description: p.description,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: { type: "website", url: path, siteName: SITE_NAME, locale: "en_SG", title, description: p.description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", site: "@hoverbotai", title, description: p.description, images: [OG_IMAGE.url] },
  }
}

function crumbs(p: PageInfo): { name: string; path: string }[] {
  return p.parent ? [...crumbs(pageInfo(p.parent)), { name: p.name, path: p.path }] : [{ name: p.name, path: p.path }]
}

function productOf(p: PageInfo) {
  const s = PRODUCTS.find((x) => p.path === `/products/${x.id}`)
  if (!s) return undefined
  return {
    name: s.name,
    description: `An invented product from Kestrel & Kit, a fictional collectibles shop built to demo a HoverBot AI assistant. ${s.note}`,
    image: `/img/${s.id}.svg`,
    category: s.kind,
  }
}

export function pageStructuredData(path: string) {
  const p = pageInfo(path)
  return pageJsonLd({
    path: p.path,
    name: p.path === "/" ? SITE_TITLE : (p.title ?? p.name),
    description: p.description,
    type: p.type,
    crumbs: crumbs(p),
    product: productOf(p),
  })
}
