import { NextResponse } from "next/server"
import { PRODUCTS, type Product } from "@/lib/catalogue"
import { money } from "@/lib/format"
import { SITE_URL } from "@/lib/seo"

/*
 * The catalogue search service behind the assistant's product cards (D-211, HOV-1643).
 *
 * HoverBot's Product Catalog skill calls a search service that implements
 * hoverbot/docs/SEARCH_SKILL_CONTRACT.md (POST /search, x-api-key). This is that service for
 * Kestrel & Kit Collectibles: the five products in lib/catalogue.ts, matched by words. Same shape as demo14's
 * (hoverbot-demo-fw) and demo12's (hoverbot-demo-hw). Each card links to the product's own page.
 */

export const dynamic = "force-dynamic"

interface SearchRequest {
  query?: { category?: string; useCase?: string; constraints?: Record<string, unknown>; exclusions?: { terms?: string[] }; maxResults?: number }
  topK?: number
  conversation?: { role: string; content: string }[]
}

const ALL = PRODUCTS.map((p) => p.id)
const LR = "lumen-ronin", TK = "tidewatch-keeper", SA = "starfall-arena-box", M3 = "mossback-series-3", M2 = "mossback-series-2"

const SYNONYMS: Record<string, string[]> = {
  figure: [LR, TK], figures: [LR, TK], scale: [LR, TK], statue: [LR, TK], lumen: [LR], ronin: [LR], tidewatch: [TK], keeper: [TK],
  preorder: [LR, TK], "pre-order": [LR, TK], preorders: [LR, TK], deposit: [LR, TK],
  card: [SA], cards: [SA], booster: [SA], box: [SA, M3, M2], boxes: [SA, M3, M2], trading: [SA], starfall: [SA], arena: [SA], tcg: [SA],
  blind: [M3, M2], toy: [M3, M2], toys: [M3, M2], "art-toy": [M3, M2], mossback: [M3, M2], series: [M3, M2], case: [M3],
  backorder: [M3], restock: [M3], "in-stock": [SA, M2], stock: [SA, M2],
  cheap: [M2, M3], affordable: [M2, M3], budget: [M2, M3],
  collectibles: ALL, collectible: ALL, products: ALL, product: ALL, range: ALL, everything: ALL,
}

const NOT_SOLD: [string, string][] = [
  ["plush", "plush toys"], ["lego", "building sets"], ["board game", "board games"], ["poster", "posters"], ["funko", "vinyl figures"], ["pokemon", "Pokemon cards"],
]

const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter(Boolean)

function card(p: Product, origin: string) {
  return {
    id: p.id,
    title: p.name,
    description: `${p.note} ${p.spec}.`,
    price: `${money(p.price)}${p.per ? ` ${p.per}` : ""}`,
    imageUrl: `${origin}/img/${p.id}.svg`,
    url: `${origin}/products/${p.id}`,
    attributes: { category: p.kind, size: p.size, spec: p.spec, stock: p.availability },
  }
}

export async function POST(req: Request) {
  const expected = process.env.CATALOG_SEARCH_KEY
  if (expected && req.headers.get("x-api-key") !== expected) return NextResponse.json({ error: "unauthorised" }, { status: 401 })
  let body: SearchRequest
  try { body = (await req.json()) as SearchRequest } catch { return NextResponse.json({ mode: "no_match", message: "Bad request" }, { status: 400 }) }
  const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || SITE_URL
  const q = body.query ?? {}
  const lastUser = [...(body.conversation ?? [])].reverse().find((m) => m.role === "user")?.content ?? ""
  const constraintText = Object.values(q.constraints ?? {}).map((v) => (typeof v === "string" || typeof v === "number" ? String(v) : "")).join(" ")
  const text = [q.category ?? "", q.useCase ?? "", constraintText, lastUser].join(" ")
  const lower = text.toLowerCase()
  const tokens = words(text)

  const anySold = tokens.some((t) => SYNONYMS[t] && SYNONYMS[t].length < 3)
  const notSold = NOT_SOLD.find(([t]) => lower.includes(t))
  if (notSold && !anySold) {
    return NextResponse.json({ mode: "not_available", message: `Kestrel & Kit has no ${notSold[1]} in its range. We have five products: two pre-order figures, a card box and two blind boxes.`, categories: PRODUCTS.map((p) => p.kind) })
  }

  const score = new Map<string, number>()
  for (const t of tokens) for (const id of SYNONYMS[t] ?? []) score.set(id, (score.get(id) ?? 0) + (SYNONYMS[t].length === 1 ? 3 : SYNONYMS[t].length <= 3 ? 2 : 1))
  // A price ceiling ("under $168", "below 168") keeps only products at or under it.
  const cap = Number(lower.match(/(?:under|below|less than|max|cheaper than)\s*(?:sgd|s?\$)?\s*(\d+)/)?.[1] ?? NaN)
  const excluded = new Set((q.exclusions?.terms ?? []).flatMap(words).flatMap((t) => (SYNONYMS[t]?.length === 1 ? SYNONYMS[t] : [])))
  let ranked = PRODUCTS.filter((p) => (score.get(p.id) ?? 0) > 0 && !excluded.has(p.id))
  if (!ranked.length && Number.isFinite(cap)) ranked = [...PRODUCTS]
  if (Number.isFinite(cap)) ranked = ranked.filter((p) => p.price <= cap)
  ranked.sort((a, b) => (score.get(b.id) ?? 0) - (score.get(a.id) ?? 0))
  const top = ranked[0] ? score.get(ranked[0].id) ?? 0 : 0
  const kept = ranked.filter((p) => (score.get(p.id) ?? 0) >= top * 0.6)
  if (!kept.length) return NextResponse.json({ mode: "no_match", message: "Nothing in the Kestrel & Kit range matches that.", categories: PRODUCTS.map((p) => p.kind), meta: { confidence: 0.1 } })
  const limit = Math.max(1, Math.min(q.maxResults ?? body.topK ?? 4, 6))
  return NextResponse.json({
    mode: "answer",
    intent: "product_search",
    results: kept.slice(0, limit).map((p) => card(p, origin)),
    categories: [...new Set(kept.map((p) => p.kind))],
    meta: { confidence: Math.min(0.95, 0.5 + top * 0.1), totalCount: kept.length },
  })
}
