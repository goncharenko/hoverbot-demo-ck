// Everything Kestrel & Kit Collectibles sells and charges, as the site shows it.
//
// These figures are copied from knowledge/, which is what the assistant answers from. The build
// fails if a number here is not in those files (scripts/verify-fiction-disclosure.mjs), so the
// page and the bot cannot disagree without someone noticing.

export type Availability = "Pre-order" | "In stock" | "Backorder"

export interface Product {
  id: string
  name: string
  kind: string
  price: number
  /** What the price is for, when it is not one item ("a box"). */
  per?: string
  availability: Availability
  /** Release window or restock estimate, as the knowledge states it. */
  timing?: string
  size: string
  spec: string
  note: string
  /** Extra facts from knowledge/, shown on the product page. */
  facts: string[]
}

export const PRODUCTS: Product[] = [
  {
    id: "lumen-ronin",
    name: "Lumen Ronin 1/7 scale figure",
    kind: "Scale figure",
    price: 289,
    availability: "Pre-order",
    timing: "Release window Q2 2027 (April to June 2027), set by the maker",
    size: "1/7 scale, 24 cm tall",
    spec: "PVC and ABS, painted",
    note: "A painted 1/7 figure on pre-order. The deposit is taken now and the balance only when it arrives.",
    facts: [
      "Deposit 20% (SGD 57.80) charged when you pre-order; balance SGD 231.20 charged when the figure arrives at our warehouse.",
      "Allocation from the maker is limited. If the maker cuts our allocation, see the allocation-cut policy.",
    ],
  },
  {
    id: "tidewatch-keeper",
    name: "Tidewatch Keeper 1/8 scale figure",
    kind: "Scale figure",
    price: 219,
    availability: "Pre-order",
    timing: "Release window Q3 2027 (July to September 2027)",
    size: "1/8 scale, 19 cm tall",
    spec: "Painted figure",
    note: "A 1/8 figure on pre-order with a deposit now and the balance on arrival.",
    facts: ["Deposit 20% (SGD 43.80); balance charged on arrival."],
  },
  {
    id: "starfall-arena-box",
    name: "Starfall Arena booster box, 24 packs",
    kind: "Trading-card box",
    price: 168,
    availability: "In stock",
    timing: "Ships in 1 to 2 working days",
    size: "24 packs",
    spec: "Sealed booster box",
    note: "A sealed 24-pack box, in stock and ready to ship.",
    facts: ["Sealed, one box per customer on release week."],
  },
  {
    id: "mossback-series-3",
    name: "Mossback Series 3 blind box",
    kind: "Art-toy blind box",
    price: 19.90,
    per: "a box",
    availability: "Backorder",
    timing: "Next restock expected in the week of 15 February 2027 (estimate from the maker, not guaranteed)",
    size: "Single blind box, or a sealed case of 12",
    spec: "Art-toy blind box",
    note: "Out of stock and on backorder. A sealed case of 12 is SGD 229.",
    facts: [
      "Join the backorder list by asking in the chat or writing to hello@kestrelandkit.example with the item name. We email you once when stock lands.",
      "Joining the list is free and does not reserve a box.",
    ],
  },
  {
    id: "mossback-series-2",
    name: "Mossback Series 2 blind box",
    kind: "Art-toy blind box",
    price: 17.90,
    per: "a box",
    availability: "In stock",
    size: "Single blind box",
    spec: "Art-toy blind box",
    note: "The previous Mossback series, in stock now.",
    facts: ["Opened blind boxes cannot be returned; sealed ones can within 7 days of delivery."],
  },
]

export function product(id: string) {
  return PRODUCTS.find((p) => p.id === id)
}

export const POLICY = {
  email: "hello@kestrelandkit.example",
  hours: "Monday to Friday, 11:00 to 19:00 Singapore time",
  deposit: "20% deposit",
  refund: "Full deposit refund within 5 business days if the maker cuts our allocation",
}
