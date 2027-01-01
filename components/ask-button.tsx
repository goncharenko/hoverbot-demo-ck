"use client"

import { askAssistant, openAssistant } from "@/lib/hoverbot"

/* A pill that opens the chat, or, given a question, types it in and sends it. Its own file
   because the pages around it are rendered on the server. */
export default function AskButton({
  children,
  question,
  className = "ff-pill",
}: {
  children: React.ReactNode
  question?: string
  className?: string
}) {
  return (
    <button type="button" onClick={() => (question ? askAssistant(question) : openAssistant())} className={className}>
      {children}
    </button>
  )
}
