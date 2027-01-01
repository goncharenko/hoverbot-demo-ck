// The policy pages, as data. Each rule is copied from knowledge/ (the assistant answers
// from the same files), and the pages, /llms-full.txt and the sitemap all read from here.

export interface Section {
  heading: string
  /** Plain paragraphs. */
  text?: string[]
  /** A bulleted list. */
  list?: string[]
  /** A numbered list of steps. */
  steps?: string[]
  /** A small two-column table. */
  table?: { head: [string, string]; rows: [string, string][] }
}

export interface InfoPage {
  path: string
  name: string
  eyebrow: string
  /** Heading: the part before the italic part, and the italic part. */
  title: [string, string]
  lead: string
  /** The knowledge file the page comes from. */
  source: string
  sections: Section[]
  ask: { question: string; label: string }
  title_tag: string
  description: string
}

export const INFO_PAGES: InfoPage[] = [
  {
    path: "/preorders",
    name: "Pre-orders",
    eyebrow: "Pre-orders",
    title: ["A 20% deposit now, ", "the balance when it arrives."],
    lead: "Every pre-order takes a 20% deposit at checkout. The balance is charged when the item reaches our Singapore warehouse, not before.",
    source: "knowledge/02-preorders.md",
    sections: [
      {
        heading: "Deposit and charging",
        list: [
          "Every pre-order takes a 20% deposit at checkout.",
          "The balance is charged automatically when the item arrives at our Singapore warehouse, not before.",
          "We email you 3 days before charging the balance. If the balance payment fails, we hold the item for 7 days.",
        ],
      },
      {
        heading: "Release windows",
        list: [
          "Release dates are windows by quarter (for example Q2 2027 means April to June 2027), set by the maker.",
          "Makers sometimes delay; we email you each time a window moves.",
          "A delay of the release window is not a reason for a refund of the deposit, but you may cancel under the cancellation rule.",
        ],
      },
      {
        heading: "Cancelling a pre-order",
        list: [
          "You can cancel a pre-order any time before the balance is charged.",
          "Cancel within 14 days of placing the pre-order: full deposit refund.",
          "Cancel after 14 days: the deposit is kept as store credit (not cash), valid 12 months.",
          "Once the balance is charged, the order is a normal sale and follows the returns rule (sealed items only, 7 days).",
          "There are no other exceptions; if you need one, the team can look at it.",
        ],
      },
    ],
    ask: { question: "Can I cancel a pre-order after paying the deposit?", label: "Ask about cancelling" },
    title_tag: "Pre-orders | Kestrel & Kit (HoverBot demo)",
    description: "The invented pre-order policy of Kestrel & Kit, a fictional collectibles shop built to demo a HoverBot AI assistant: deposit, balance, cancelling.",
  },
  {
    path: "/allocation-cuts",
    name: "Allocation cuts",
    eyebrow: "Allocation cuts",
    title: ["If the maker sends fewer, ", "your deposit comes back."],
    lead: "Makers sometimes send fewer units than we ordered. Pre-orders are filled in the order they were placed.",
    source: "knowledge/03-allocation-cuts.md",
    sections: [
      {
        heading: "What happens to your pre-order",
        list: [
          "Makers sometimes send fewer units than we ordered. Pre-orders are filled in the order they were placed.",
          "If your pre-order cannot be filled, we email you within 2 working days of hearing from the maker.",
          "You get a full refund of your deposit to the original payment method within 5 business days. No store credit is forced on you.",
          "You may instead choose to move the deposit to another pre-order; tell the team in reply to the email.",
          "We never charge the balance on a pre-order we cannot fill.",
        ],
      },
    ],
    ask: { question: "The maker cut allocations, what happens to my deposit?", label: "Ask about an allocation cut" },
    title_tag: "Allocation cuts | Kestrel & Kit (HoverBot demo)",
    description: "What happens when the maker cuts allocations at Kestrel & Kit, a fictional collectibles shop built to demo a HoverBot AI assistant: deposit refund.",
  },
  {
    path: "/shipping",
    name: "Shipping & returns",
    eyebrow: "Shipping & returns",
    title: ["Mixed orders, delivery ", "and returns."],
    lead: "An order that mixes pre-order and in-stock items ships together by default. You can choose to split it.",
    source: "knowledge/04-shipping.md",
    sections: [
      {
        heading: "Mixed orders (pre-order plus in-stock items)",
        list: [
          "By default, an order that mixes pre-order and in-stock items ships together when every item has arrived.",
          "You can choose to split it instead: in-stock items ship now and each pre-order ships when it lands. Each extra parcel costs SGD 4.50 in Singapore. Choose at checkout or ask in the chat before the in-stock items ship.",
          "You can also combine two separate orders into one parcel if neither has shipped; ask the team.",
        ],
      },
      {
        heading: "Delivery",
        list: [
          "Singapore: tracked courier SGD 4.50, free on orders over SGD 150, 1 to 3 working days after dispatch. Self-collection at our Ubi pick-up point is free.",
          "International: Malaysia, Indonesia, Philippines, Thailand, Australia, tracked, rates shown at checkout, 5 to 12 working days.",
        ],
      },
      {
        heading: "Returns",
        list: [
          "Sealed, unopened items can be returned within 7 days of delivery. Opened blind boxes and opened booster packs cannot be returned.",
          "Damaged or wrong items: tell us within 48 hours of delivery with photos; we replace or refund and pay the postage.",
        ],
      },
    ],
    ask: { question: "I ordered a pre-order and an in-stock card box together, will they ship separately?", label: "Ask about a mixed order" },
    title_tag: "Shipping & returns | Kestrel & Kit (HoverBot demo)",
    description: "The invented shipping and returns rules of Kestrel & Kit, a fictional collectibles shop built to demo a HoverBot AI assistant: mixed orders, parcels.",
  },
  {
    path: "/contact",
    name: "Contact",
    eyebrow: "Contact",
    title: ["Talk to the team, ", "or ask the assistant."],
    lead: "The team answers Monday to Friday, 11:00 to 19:00 Singapore time.",
    source: "knowledge/05-contact.md",
    sections: [
      {
        heading: "Contact and team hours",
        list: [
          "Chat on the site, or email hello@kestrelandkit.example. Order numbers start with KK-.",
          "Team hours: Monday to Friday, 11:00 to 19:00 Singapore time. Outside these hours the assistant answers and a person replies the next working day.",
          "Pick-up point: Ubi, Singapore, Tuesday and Saturday 13:00 to 18:00 by appointment email.",
          "This is a demo shop: no real orders are taken and the email address is not real.",
        ],
      },
    ],
    ask: { question: "Can I speak to a person, and when is the team available?", label: "Ask for a person" },
    title_tag: "Contact | Kestrel & Kit (HoverBot demo)",
    description: "How to reach the team at Kestrel & Kit, a fictional collectibles shop built to demo a HoverBot AI assistant: email, hours and the Ubi pick-up point.",
  },
]

export function infoPage(path: string) {
  const p = INFO_PAGES.find((x) => x.path === path)
  if (!p) throw new Error(`lib/content.ts has no page ${path}`)
  return p
}
