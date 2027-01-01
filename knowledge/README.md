# Knowledge for Kestrel & Kit Collectibles (fictional demo)

These five files are the single source of truth for every product, price, date, policy and contact
fact on this site and for the HoverBot assistant. Kestrel & Kit is a fictional Singapore collectibles
shop made for a HoverBot demo: nothing here is a real business.

- `01-catalogue.md`: the five products (two pre-order figures, a card box, two blind boxes), prices (SGD) and availability.
- `02-preorders.md`: the 20% deposit, when the balance is charged, release windows and cancelling.
- `03-allocation-cuts.md`: what happens to a pre-order when the maker sends fewer units.
- `04-shipping.md`: mixed orders, delivery rates and times, and returns.
- `05-contact.md`: contact, team hours and the Ubi pick-up point.

Rules: change a fact here first, then on the site (`lib/catalogue.ts`, `lib/content.ts`). The build
runs `scripts/verify-fiction-disclosure.mjs`, which fails when a figure in `lib/catalogue.ts` or a
`cm` or dollar figure in the code is not in these files.
