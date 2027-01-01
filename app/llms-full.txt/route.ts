import { PRODUCTS, POLICY } from "@/lib/catalogue"
import { INFO_PAGES } from "@/lib/content"
import { money } from "@/lib/format"
import { PAGES } from "@/lib/pages"
import { SITE_URL } from "@/lib/seo"

// /llms-full.txt: the site's content in plain Markdown, built from the modules the pages render.
export const dynamic = "force-static"

const url = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`)

function body() {
  const out: string[] = []
  out.push("# Kestrel & Kit Collectibles (HoverBot demo): full text", "")
  out.push("> Kestrel & Kit Collectibles is a fictional collectibles shop. This site exists to demonstrate a HoverBot AI assistant answering from a knowledge base. Kestrel & Kit is not a real business: every product, price, date and policy is invented.", "")
  out.push("HoverBot (https://www.hoverbot.ai) is an AI chatbot platform that answers customer questions from a company's own catalog, policies and documentation.", "")
  out.push("## Pages", "")
  for (const p of PAGES) out.push(`- [${p.title ?? "Home"}](${url(p.path)}): ${p.description}`)
  out.push("", `## Products (${url("/products")})`, "")
  for (const p of PRODUCTS) {
    out.push(`### ${p.name} (${url(`/products/${p.id}`)})`, "", `- Price: ${money(p.price)}${p.per ? ` ${p.per}` : ""}`, `- Availability: ${p.availability}${p.timing ? `. ${p.timing}` : ""}`, `- Size: ${p.size}`, `- Details: ${p.spec}`)
    for (const f of p.facts) out.push(`- ${f}`)
    out.push("")
  }
  for (const i of INFO_PAGES) {
    out.push(`## ${i.name} (${url(i.path)})`, "")
    for (const s of i.sections) {
      out.push(`### ${s.heading}`, "")
      for (const t of s.text ?? []) out.push(t, "")
      for (const t of s.list ?? []) out.push(`- ${t}`)
      ;(s.steps ?? []).forEach((t, n) => out.push(`${n + 1}. ${t}`))
      for (const [a, b] of s.table?.rows ?? []) out.push(`- ${a}: ${b}`)
      out.push("")
    }
  }
  out.push(`Contact: ${POLICY.email}, ${POLICY.hours}.`, "")
  return out.join("\n") + "\n"
}

export function GET() {
  return new Response(body(), { headers: { "content-type": "text/plain; charset=utf-8" } })
}
