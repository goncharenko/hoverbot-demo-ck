import Link from "next/link"
import { notFound } from "next/navigation"
import AskButton from "@/components/ask-button"
import PageJsonLd from "@/components/json-ld"
import { pageMetadata } from "@/lib/pages"
import { PRODUCTS } from "@/lib/catalogue"
import { money } from "@/lib/format"

/* One page per product, so the chat can follow a visitor from product to product and the assistant's
   cards have somewhere to link. Every figure is in knowledge/01-catalogue.md. */

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const p = PRODUCTS.find((x) => x.id === id)
  return p ? pageMetadata(`/products/${p.id}`) : { title: "Kestrel & Kit (HoverBot demo)" }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const p = PRODUCTS.find((x) => x.id === id)
  if (!p) notFound()
  const others = PRODUCTS.filter((x) => x.id !== p.id)
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
      <PageJsonLd path={`/products/${p.id}`} />
      <p className="text-sm text-[var(--ff-faint)]">
        <Link href="/products" className="ff-link">Products</Link> / {p.name}
      </p>
      <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/img/${p.id}.svg`} alt={`${p.name}, illustration`} className="aspect-[8/10] w-full max-w-md rounded-[22px] object-cover" />
        <div>
          <p className="ff-eyebrow">{p.kind}</p>
          <h1 className="ff-serif mt-2 text-4xl leading-tight sm:text-5xl">{p.name}</h1>
          <p className="ff-serif ff-num mt-3 text-3xl">{money(p.price)}{p.per ? <span className="text-lg text-[var(--ff-faint)]"> {p.per}</span> : null}</p>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--ff-slate)]">{p.note}</p>
          <dl className="mt-6 max-w-md space-y-3 text-[15px]">
            <div><dt className="ff-eyebrow">Availability</dt><dd className="mt-1 text-[var(--ff-slate)]">{p.availability}{p.timing ? `. ${p.timing}` : ""}.</dd></div>
            <div><dt className="ff-eyebrow">Size</dt><dd className="mt-1 text-[var(--ff-slate)]">{p.size}.</dd></div>
            <div><dt className="ff-eyebrow">Details</dt><dd className="mt-1 text-[var(--ff-slate)]">{p.spec}.</dd></div>
          </dl>
          {p.facts.length > 0 && (
            <ul className="mt-5 max-w-md space-y-2 text-[15px] leading-relaxed text-[var(--ff-slate)]">
              {p.facts.map((f) => <li key={f}>{f}</li>)}
            </ul>
          )}
          <AskButton question={`Tell me about the ${p.name}: availability, timing and what I pay when.`} className="ff-pill mt-6 inline-block">Ask the assistant</AskButton>
          <p className="mt-6 text-sm text-[var(--ff-faint)]">
            See the <Link href="/preorders" className="ff-link">pre-order rules</Link>, <Link href="/allocation-cuts" className="ff-link">allocation cuts</Link> and <Link href="/shipping" className="ff-link">shipping and returns</Link>.</p>
        </div>
      </div>
      <div className="mt-14 border-t border-[var(--ff-line)] pt-8">
        <p className="ff-eyebrow">Other products</p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {others.map((o) => (
            <li key={o.id}><Link href={`/products/${o.id}`} className="ff-pill-soft">{o.name}, {money(o.price)}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
