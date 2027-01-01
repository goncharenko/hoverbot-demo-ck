"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import AskButton from "@/components/ask-button"

const nav = [
  { href: "/products", label: "Products" },
  { href: "/preorders", label: "Pre-orders" },
  { href: "/allocation-cuts", label: "Allocation cuts" },
  { href: "/shipping", label: "Shipping" },
  { href: "/contact", label: "Contact" },
]

export function KestrelMark({ className = "h-6 w-6" }: { className?: string }) {
  // A bird in flight over a small cube: a kestrel and a kit.
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 8c3-3 7-3 10 1 3-4 7-4 10-1-3 0-5 1-7 3l-3 2-3-2c-2-2-4-3-7-3Z" />
      <path d="M8 15l4-2 4 2v4l-4 2-4-2v-4ZM8 15l4 2 4-2M12 17v4" />
    </svg>
  )
}

export function KestrelWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 text-[var(--ff-ink)] ${className}`}>
      <KestrelMark />
      <span className="ff-serif text-[1.5rem] leading-none">Kestrel &amp; Kit</span>
    </span>
  )
}

/* Not sticky, on purpose. See the comment in disclosure-banner.tsx. */
export default function SiteHeader() {
  const pathname = usePathname()
  return (
    <header className="relative z-10 px-5 pt-5 sm:px-8">
      <div className="ff-nav-pill mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-3">
        <Link href="/" aria-label="Kestrel &amp; Kit Collectibles, home">
          <KestrelWordmark />
        </Link>
        <nav className="order-3 flex w-full flex-wrap items-center gap-x-6 gap-y-2 text-[14px] md:order-none md:w-auto">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={pathname.startsWith(n.href) ? "page" : undefined}
              className={
                pathname.startsWith(n.href)
                  ? "text-[var(--ff-ink)] underline decoration-[var(--ff-accent)] underline-offset-[6px]"
                  : "text-[var(--ff-ink)]/70 transition-colors hover:text-[var(--ff-ink)]"
              }
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <AskButton>Ask the assistant</AskButton>
        </div>
      </div>
    </header>
  )
}
