// The HoverBot widget, as this site talks to it.
//
// The bundle is a plain <script async> in app/layout.tsx and constructs `window.hoverBotWidget`
// on window load, so every call here waits for the instance instead of assuming it.

// Served by the demo hub and rebuilt from the product's main branch (scripts/sync-widget.sh in
// hoverbot-demo-main). Not cdn.hoverbot.ai: nothing publishes to that, and this demo ran a
// November 2025 bundle from it for a month, so the new widget never appeared here.
//
// HOV-677: this demo loads the sandbox's released bundle instead, because the hub's copy was
// synced on 22 October, before the chat could follow a visitor across pages (HOV-527, v0.14.29).
// Back to the hub once it is synced again and carries `hb-next-follow`.
export const HOVERBOT_WIDGET_SRC =
  process.env.NEXT_PUBLIC_HOVERBOT_WIDGET_SRC || "https://sandbox.hoverbot.ai/widget.js"

// The bundle is environment-neutral. Every demo bot lives on the sandbox.
export const HOVERBOT_API_BASE = "https://sandbox.hoverbot.ai"

export interface HoverBotWidget {
  openChat: () => boolean
  ask?: (text: string, options?: { typing?: boolean }) => boolean
  getState: () => { isOpen: boolean; isChatbotAvailable: boolean; wsConnected: boolean; ui?: string }
}

declare global {
  interface Window {
    hoverBotWidget?: HoverBotWidget
  }
}

export function whenWidgetReady(timeoutMs = 10000): Promise<HoverBotWidget | null> {
  return new Promise((resolve) => {
    const started = Date.now()
    const check = () => {
      if (window.hoverBotWidget) return resolve(window.hoverBotWidget)
      if (Date.now() - started > timeoutMs) return resolve(null)
      setTimeout(check, 100)
    }
    check()
  })
}

/** Types the question into the chat and sends it. False when the widget cannot take it. */
export async function askAssistant(text: string): Promise<boolean> {
  const widget = await whenWidgetReady()
  if (!widget) return false
  if (widget.ask) return widget.ask(text, { typing: true })
  widget.openChat()
  return false
}

export async function openAssistant(): Promise<void> {
  const widget = await whenWidgetReady()
  widget?.openChat()
}
