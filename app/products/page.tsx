import PageJsonLd from "@/components/json-ld"
import { pageMetadata } from "@/lib/pages"
import Link from "next/link"
import AskButton from "@/components/ask-button"
import PageHeader from "@/components/page-header"
import Reveal from "@/components/reveal"
import { PRODUCTS } from "@/lib/catalogue"
import { money } from "@/lib/format"

export const metadata = pageMetadata("/products")

/* Every figure here is in knowledge/01-catalogue.md. */

export default function Products() {
  return (
    <>
      <PageJsonLd path="/products" />
      <PageHeader
        eyebrow="Products"
        title={<>Five products, <em>availability stated.</em></>}
        lead="Two figures on pre-order, a card box, and two art-toy blind boxes. Prices are in Singapore dollars."
      />
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Reveal as="article" key={p.id} className="border-t border-[var(--ff-ink)] pt-6">
              <Link href={`/products/${p.id}`} aria-label={`See the ${p.name}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/img/${p.id}.svg`} alt="" className="aspect-[8/10] w-full rounded-[22px] object-cover" />
              </Link>
              <div className="mt-5 flex items-baseline justify-between gap-3">
                <h3 className="ff-serif text-2xl leading-tight">{p.name}</h3>
                <p className="ff-serif ff-num text-xl whitespace-nowrap">{money(p.price)}{p.per ? ` ${p.per}` : ""}</p>
              </div>
              <p className="mt-1 text-sm text-[var(--ff-faint)]">{p.kind}. <span className="font-medium text-[var(--ff-accent)]">{p.availability}</span></p>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ff-slate)]">{p.note}</p>
              <Link href={`/products/${p.id}`} className="ff-pill mt-5 inline-block">Details and availability</Link>
              <AskButton question={`Tell me about the ${p.name}: availability, timing and what I pay when.`} className="ff-link ml-5 mt-5">Ask</AskButton>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 border-t border-[var(--ff-ink)] pt-10">
          <p className="ff-eyebrow">Pre-ordering?</p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--ff-slate)]">
            Not sure when you pay, or what happens if the maker sends fewer? Ask the assistant, or read the <Link href="/preorders" className="ff-link">pre-order rules</Link>.
          </p>
          <AskButton question="When does the Lumen Ronin 1/7 figure ship, and when am I charged?" className="ff-link mt-4">Ask about the Lumen Ronin</AskButton>
        </div>
      </section>
    </>
  )
}
