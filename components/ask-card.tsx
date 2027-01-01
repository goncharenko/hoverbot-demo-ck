"use client"

import { ArrowUpRight } from "lucide-react"
import { askAssistant } from "@/lib/hoverbot"

/* A question set like a line in a magazine's contents page. Clicking it asks the assistant. */
export default function AskCard({ question, hint }: { question: string; hint: string }) {
  return (
    <button
      type="button"
      onClick={() => askAssistant(question)}
      className="group flex w-full items-baseline gap-4 border-t border-[var(--ff-line)] py-5 text-left transition-colors hover:border-[var(--ff-ink)]"
    >
      <span className="min-w-0 flex-1">
        <span className="ff-serif block text-2xl leading-tight sm:text-[1.7rem]">{question}</span>
        <span className="mt-1.5 block text-sm text-[var(--ff-faint)]">{hint}</span>
      </span>
      <span className="grid h-8 w-8 flex-none translate-y-1 place-items-center rounded-full bg-[var(--ff-mist)] text-[var(--ff-ink)] transition group-hover:bg-[var(--ff-ink)] group-hover:text-white">
        <ArrowUpRight className="h-4 w-4" aria-hidden />
      </span>
    </button>
  )
}
