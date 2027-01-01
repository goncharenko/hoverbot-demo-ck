"use client"

import { useRef, useState } from "react"
import { Clock, Package, Wallet, Ban, Boxes, ArrowUpRight, ChevronLeft, ChevronRight, X, type LucideIcon } from "lucide-react"
import { askAssistant } from "@/lib/hoverbot"

// What the chatbot does for this business, one job per card, each with a question that proves it.
// The expected answer for each is in demo/prompts.md, which is what the live answers are checked
// against. Change a question only after asking it again: these cards promise the answer exists.
export const SCENARIOS: { job: string; outcome: string; question: string; icon: LucideIcon }[] = [
  { job: "Explains timing and charges", outcome: "Q2 2027 window, 20% deposit now, balance on arrival", question: "When does the Lumen Ronin 1/7 figure ship, and when am I charged?", icon: Clock },
  { job: "Handles mixed orders", outcome: "Ship together by default, or split for SGD 4.50 a parcel", question: "I ordered a pre-order and an in-stock card box together, will they ship separately?", icon: Package },
  { job: "Explains allocation cuts", outcome: "Full deposit refund within 5 business days, or move it", question: "The maker cut allocations, what happens to my deposit?", icon: Wallet },
  { job: "Knows the cancel rule", outcome: "14 days for a refund, then store credit", question: "Can I cancel a pre-order after paying the deposit?", icon: Ban },
  { job: "Checks restocks honestly", outcome: "Backorder, an estimate that is not guaranteed, a free list", question: "Is the Mossback Series 3 blind box back in stock?", icon: Boxes },
]

// HoverBot demo chrome, not part of the Kestrel & Kit site: a drop-down of the demo bar's "Try a
// scenario" link, in the bar's literal Grain colours, never the site's palette (the site plays a
// customer, only the bar and this panel are ours). Open by default and pinned under the bar while
// the page scrolls, so a visitor can try the next scenario from anywhere. Frosted, so the site
// shows through. Below lg the cards are a swipe row, so arrows and dots show there are more and
// step through them; the demo bar folds the panel away once the visitor scrolls, so it never
// sits over the page.
export default function ScenarioPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const rowRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [edge, setEdge] = useState({ start: true, end: false })
  const cards = () => Array.from(rowRef.current?.children ?? []) as HTMLElement[]
  const goTo = (i: number) => {
    const row = rowRef.current, card = cards()[i]
    if (!row || !card) return
    row.scrollTo({ left: card.offsetLeft - row.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft), behavior: "smooth" })
  }
  const step = (dir: 1 | -1) => {
    const row = rowRef.current, card = cards()[0]
    if (!row || !card) return
    row.scrollBy({ left: dir * (card.offsetWidth + parseFloat(getComputedStyle(row).columnGap || "0")), behavior: "smooth" })
  }
  const onRowScroll = () => {
    const row = rowRef.current
    if (!row) return
    setEdge({ start: row.scrollLeft <= 4, end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 4 })
    if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) return setActive(SCENARIOS.length - 1)
    const left = row.scrollLeft
    let best = 0
    cards().forEach((c, i) => { if (Math.abs(c.offsetLeft - row.offsetLeft - left) < Math.abs(cards()[best].offsetLeft - row.offsetLeft - left)) best = i })
    setActive(best)
  }
  if (!open) return null
  return (
    <section
      id="hb-demo-scenarios"
      aria-labelledby="try-a-scenario"
      className="fixed inset-x-0 top-11 z-[99998] border-b border-white/10 bg-[#171310]/90 text-[#f4efe8] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl backdrop-saturate-150"
      style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
    >
      <div className="mx-auto max-w-[1240px] px-3 py-3 sm:px-4">
        <div className="flex items-center gap-3">
          <h2 id="try-a-scenario" className="text-[13px] font-semibold">
            <span className="text-[#d4b378]">Try a scenario.</span>{" "}
            <span className="font-normal text-[#cfc4b4] sm:hidden">Tap one to ask it live.</span>
            <span className="hidden font-normal text-[#cfc4b4] sm:inline">How a HoverBot chatbot helps this collectibles shop. Click one: it is typed and answered live.</span>
          </h2>
          <span className="hidden text-[11.5px] text-[#bdb2a2] md:inline lg:ml-auto">
            Fictional demo: Kestrel & Kit is a fictional shop, not a real store.
          </span>
          <div className="ml-auto flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={edge.start}
              aria-label="Previous scenario"
              aria-controls="hb-scenario-row"
              className="grid h-7 w-7 flex-none place-items-center rounded-full border border-white/15 text-[#f4efe8] transition hover:border-[#c2954f]/60 disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={edge.end}
              aria-label="Next scenario"
              aria-controls="hb-scenario-row"
              className="grid h-7 w-7 flex-none place-items-center rounded-full border border-white/15 text-[#f4efe8] transition hover:border-[#c2954f]/60 disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Hide scenarios"
            className="grid h-7 w-7 flex-none place-items-center rounded-full text-[#cfc4b4] transition hover:bg-white/10 hover:text-[#f4efe8] lg:ml-0"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div id="hb-scenario-row" ref={rowRef} onScroll={onRowScroll} className="-mx-3 mt-2.5 flex snap-x snap-mandatory scroll-px-3 gap-2.5 overflow-x-auto px-3 pb-1 [scrollbar-width:none] sm:mx-0 sm:mt-2.5 sm:scroll-px-0 sm:gap-2.5 sm:px-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
          {SCENARIOS.map(({ job, outcome, question, icon: Icon }, i) => (
            <button
              key={job}
              type="button"
              onClick={() => {
                askAssistant(question)
                if (window.innerWidth < 1024) onClose()
              }}
              style={{ animationDelay: `${0.05 + i * 0.06}s` }}
              className="ff-rise group flex w-[250px] flex-none snap-start flex-col gap-2 rounded-2xl border border-white/12 bg-white/[0.07] p-3 text-left transition duration-300 hover:-translate-y-0.5 hover:border-[#c2954f]/60 hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4b378] lg:w-auto"
            >
              <span className="flex items-center gap-2">
                <span className="grid h-7 w-7 flex-none place-items-center rounded-lg bg-[#c2954f]/20 text-[#d4b378]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-[13px] font-semibold leading-tight">{job}</span>
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 flex-none text-[#bdb2a2] transition group-hover:text-[#d4b378]" aria-hidden="true" />
              </span>
              <span className="text-[12.5px] leading-snug text-[#f4efe8]/90">&ldquo;{question}&rdquo;</span>
              <span className="text-[11.5px] leading-snug text-[#bdb2a2]">{outcome}</span>
            </button>
          ))}
        </div>
        <div className="mt-2 flex justify-center gap-1.5 lg:hidden" aria-hidden="true">
          {SCENARIOS.map(({ job }, i) => (
            <span
              key={job}
              onClick={() => goTo(i)}
              className={`h-1.5 cursor-pointer rounded-full transition-all ${i === active ? "w-4 bg-[#d4b378]" : "w-1.5 bg-white/30"}`}
            />
          ))}
        </div>
        <p className="mt-1.5 text-[11px] leading-snug text-[#bdb2a2] md:hidden">Fictional demo: Kestrel & Kit is a fictional shop, not a real store.</p>
      </div>
    </section>
  )
}
