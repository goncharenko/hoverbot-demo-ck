import Link from "next/link"
import AskButton from "@/components/ask-button"
import { KestrelWordmark } from "@/components/site-header"

/*
 * The footer: a closing line in bold grotesk and the way into the chat, then what a shopper
 * looks for at the bottom of a collectibles shop page: the products, pre-orders, allocation cuts, shipping and contact.
 *
 * What a real store would also put here is deliberately missing: a phone number, an address,
 * social accounts. Kestrel & Kit has none, and a demo should not invent them.
 */

const columns: { title: string; items: { label: string; href?: string }[] }[] = [
  {
    title: "Products",
    items: [
      { label: "Scale figures", href: "/products/lumen-ronin" },
      { label: "Card boxes", href: "/products/starfall-arena-box" },
      { label: "Blind boxes", href: "/products/mossback-series-3" },
      { label: "All five", href: "/products" },
    ],
  },
  {
    title: "Help",
    items: [
      { label: "Pre-orders", href: "/preorders" },
      { label: "Allocation cuts", href: "/allocation-cuts" },
      { label: "Shipping and returns", href: "/shipping" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Chat with a person",
    items: [{ label: "Monday to Friday" }, { label: "11:00 to 19:00 Singapore time" }, { label: "hello@kestrelandkit.example", href: "/contact" }],
  },
  {
    title: "Good to know",
    items: [{ label: "20% deposit on pre-orders" }, { label: "Balance charged on arrival" }, { label: "Sealed items: 7-day returns" }],
  },
]

export default function SiteFooter() {
  return (
    <footer className="mt-28 border-t border-[var(--ff-line)] sm:mt-36">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <p className="ff-display max-w-sm text-5xl sm:text-6xl">
              Pre-order, <em className="block">explained plainly.</em>
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--ff-slate)]">
              Five products, with the price, the timing and the pre-order rules stated.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2">
              <AskButton>Ask the assistant</AskButton>
              <Link href="/products" className="ff-pill-soft">
                See the products
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="ff-eyebrow">{c.title}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-[var(--ff-slate)]">
                  {c.items.map((i) => (
                    <li key={i.label}>
                      {i.href ? (
                        <Link href={i.href} className="transition-colors hover:text-[var(--ff-ink)]">
                          {i.label}
                        </Link>
                      ) : (
                        i.label
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-[var(--ff-line)] pt-7">
          <KestrelWordmark />
          <p className="max-w-2xl text-xs leading-relaxed text-[var(--ff-faint)]">
            Kestrel &amp; Kit is a fictional collectibles shop created to demonstrate{" "}
            <a href="https://www.hoverbot.ai" className="text-[var(--ff-ink)] underline underline-offset-2">
              HoverBot
            </a>
            . It has no warehouse, no couriers and no customers, and none of the products, prices or
            policies on this site are real.
          </p>
          <p className="flex items-center gap-2 text-xs whitespace-nowrap text-[var(--ff-faint)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--ff-accent)]" />
            Assistant by HoverBot
          </p>
        </div>
      </div>
    </footer>
  )
}
