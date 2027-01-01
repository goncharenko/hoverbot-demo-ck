import type { Metadata } from "next"
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google"
import "./globals.css"
import DemoBar from "@/components/demo-bar"
import DisclosureBanner from "@/components/disclosure-banner"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import SiteAnalytics from "@/components/site-analytics"
import { Analytics } from "@vercel/analytics/next"
import { HOVERBOT_API_BASE, HOVERBOT_WIDGET_SRC } from "@/lib/hoverbot"
import { OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL, structuredData } from "@/lib/seo"

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" })
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" })

const chatbotId = process.env.NEXT_PUBLIC_HOVERBOT_CHATBOT_ID
const apiKey = process.env.NEXT_PUBLIC_HOVERBOT_API_KEY

// The title and description name the page for what it is, a HoverBot demonstration, so a search
// result says "demo" before anyone clicks. Every content page is indexable (HOV-1224, which
// replaces the HOV-63 rule of indexing the home page only): each page sets its own title,
// description and canonical from lib/pages.ts. Only the cart stays noindex (app/cart/page.tsx).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "HoverBot", url: "https://www.hoverbot.ai" }],
  creator: "HoverBot",
  publisher: "HoverBot",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_SG",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    // The hub card's screenshot of this site (demo.hoverbot.ai/industry-demos), resized (HOV-852).
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@hoverbotai",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
}

// No cart on this demo, so the chat shows no Add button on product cards.
const ADD_TO_CART = ""

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // The design (new or classic), colours, home screen and nudge all come from the bot's own
  // settings on the sandbox, so what a visitor sees here is what the dashboard configured.
  // Only the things that belong to the page are set here.
  const widgetConfig = {
    chatbotId,
    apiKey,
    apiBaseUrl: HOVERBOT_API_BASE,
    wsBaseUrl: HOVERBOT_API_BASE,
    // No newSessionOnOpen here (HOV-677): it turns off saving the conversation, and the chat can
    // only follow a visitor from page to page when the conversation is kept. A visitor starts a
    // new one with the + in the chat header.
    placeholder: "Ask about pre-orders, shipping or restocks",
  }

  return (
    <html lang="en" className={`${hanken.variable} ${instrument.variable}`}>
      <body>
        <DemoBar />
        <DisclosureBanner />
        {/* The streak field starts above the header and is clipped here, under the banner. */}
        <div className="relative overflow-clip">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <SiteAnalytics site="demo-ck" />
        <Analytics />
        {/*
          Plain <script> tags, deliberately, NOT next/script. See hoverbot-demo-bk/app/layout.tsx
          for why: next/script with afterInteractive registers the widget's `load` listener too
          late, and window.hoverBotWidget is never created.
        */}
        {chatbotId && apiKey && (
          <>
            <script
              dangerouslySetInnerHTML={{
                __html: `window.HOVERBOT_CONFIG=${JSON.stringify(widgetConfig)};${ADD_TO_CART}`,
              }}
            />
            <script src={HOVERBOT_WIDGET_SRC} async />
          </>
        )}
      </body>
    </html>
  )
}
