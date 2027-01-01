import type { Metadata } from "next"
import Link from "next/link"
import PageJsonLd from "@/components/json-ld"
import { pageMetadata } from "@/lib/pages"
import AskButton from "@/components/ask-button"
import AskCard from "@/components/ask-card"
import HeroPhoto from "@/components/hero-photo"
import Reveal from "@/components/reveal"
import { PRODUCTS } from "@/lib/catalogue"
import { money } from "@/lib/format"

export const metadata: Metadata = {
  ...pageMetadata("/"),
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
}

/* Every figure on this page is in knowledge/. The assistant answers from the same files. */

const facts = [
  { title: "20% deposit", body: "Every pre-order takes a 20% deposit at checkout. The balance is charged when the item reaches our Singapore warehouse." },
  { title: "Balance only on arrival", body: "We email you 3 days before charging the balance, and hold the item for 7 days if a payment fails." },
  { title: "Deposit back if cut", body: "If the maker sends fewer units and yours cannot be filled, you get a full deposit refund within 5 business days." },
  { title: "Ships together or split", body: "Mixed orders ship together by default. Split them for SGD 4.50 per extra parcel in Singapore." },
]

const questions = [
  { question: "When does the Lumen Ronin 1/7 figure ship, and when am I charged?", hint: "Q2 2027 window, 20% deposit now, balance on arrival" },
  { question: "I ordered a pre-order and an in-stock card box together, will they ship separately?", hint: "Ship together by default, or split for SGD 4.50" },
  { question: "The maker cut allocations, what happens to my deposit?", hint: "Full refund within 5 business days, or move it" },
  { question: "Can I cancel a pre-order after paying the deposit?", hint: "14 days for a refund, then store credit" },
  { question: "Is the Mossback Series 3 blind box back in stock?", hint: "Backorder, restock estimate and the free list" },
]

export default function Home() {
  const featured = [PRODUCTS[0], PRODUCTS[2], PRODUCTS[3]]
  return (
    <>
      <PageJsonLd path="/" />
      <section className="relative overflow-hidden">
        <HeroPhoto />
        <div className="relative mx-auto flex min-h-[34rem] max-w-6xl flex-col px-5 pt-20 pb-40 sm:px-8 md:min-h-[38rem] md:pt-24">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="flex flex-col items-start text-left">
              <span className="ff-chip ff-rise">Figures, card boxes and blind boxes, Singapore</span>
              <h1 className="ff-display ff-rise mt-6 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl" style={{ animationDelay: "0.08s" }}>
                Pre-order with
                <br />
                <em>no surprises.</em>
              </h1>
              <p className="ff-rise mt-6 max-w-md text-[15px] leading-relaxed text-[var(--ff-slate)]" style={{ animationDelay: "0.16s" }}>
                Know when you are charged, when it ships and what happens to your deposit if the maker delays or cuts supply, before you pay anything.
              </p>
              <div className="ff-rise mt-8 flex flex-wrap items-center gap-5" style={{ animationDelay: "0.24s" }}>
                <Link href="/products" className="ff-pill">See the products</Link>
                <a href="#ask" className="ff-link">Ask the assistant</a>
              </div>
            </div>
            <Reveal delay={120} className="ff-frost-card mt-2 max-w-sm p-7 lg:justify-self-end">
              <p className="ff-eyebrow">Cancel for a full refund</p>
              <p className="ff-display mt-3 text-4xl">14 days</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ff-slate)]">
                Cancel a pre-order within 14 days and the deposit comes back in full. After that it is kept as store credit, valid 12 months.
              </p>
              <Link href="/preorders" className="ff-link mt-4 inline-block">How pre-orders work</Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <ul className="grid gap-x-10 border-t border-[var(--ff-line)] sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 70} className="border-b border-[var(--ff-line)] py-7 lg:border-b-0">
              <p className="ff-serif text-2xl leading-tight">{f.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ff-slate)]">{f.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 sm:pt-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="ff-eyebrow">The products</p>
            <h2 className="ff-display mt-4 max-w-xl text-5xl text-balance sm:text-6xl">
              Five products, <em>every status listed.</em>
            </h2>
          </div>
          <Link href="/products" className="ff-link">All five &rarr;</Link>
        </Reveal>
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal as="article" key={p.id} delay={i * 90}>
              <Link href={`/products/${p.id}`} aria-label={`See the ${p.name}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/img/${p.id}.svg`} alt="" className="aspect-[8/10] w-full rounded-[22px] object-cover" />
              </Link>
              <div className="mt-5 flex items-baseline justify-between gap-3">
                <h3 className="ff-serif text-[1.5rem] leading-tight">{p.name}</h3>
                <p className="ff-serif ff-num text-[1.3rem] leading-tight whitespace-nowrap">{money(p.price)}{p.per ? ` ${p.per}` : ""}</p>
              </div>
              <p className="ff-num mt-1.5 text-sm text-[var(--ff-faint)]">{p.kind}. {p.availability}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ff-slate)]">{p.note}</p>
              <AskButton question={`Tell me about the ${p.name}: availability, timing and what I pay when.`} className="ff-link mt-4">Ask about this product</AskButton>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="ask" className="mx-auto max-w-6xl scroll-mt-16 px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <Reveal>
            <p className="ff-eyebrow">The assistant</p>
            <h2 className="ff-display mt-4 text-5xl text-balance sm:text-6xl">
              Ask it what you&rsquo;d ask <em>at the counter.</em>
            </h2>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-[var(--ff-slate)]">
              It answers from Kestrel &amp; Kit&rsquo;s own product sheets and its pre-order, allocation-cut, shipping and returns
              rules. It cannot approve an exception or a refund, and it hands you to a person when it should.
            </p>
            <AskButton className="ff-pill mt-7">Open the chat</AskButton>
          </Reveal>
          <Reveal delay={100} className="border-b border-[var(--ff-line)]">
            {questions.map((q) => (
              <AskCard key={q.question} {...q} />
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
