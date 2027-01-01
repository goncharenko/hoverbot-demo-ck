#!/usr/bin/env node
/**
 * demo-ck presents a fictional shop, Kestrel & Kit Collectibles. Every product, price, date and policy on it is
 * invented. A visitor must be able to tell that without asking.
 *
 * This guard fails the BUILD, not a test run, because the failure it prevents already
 * happened twice: demo1 and demo2 both served fabricated customers and prices to production
 * before anyone noticed (AP-18). It reads source, so it runs before a deploy rather than
 * after one.
 *
 * Prices and sizes are the point of this demo , so they are allowed and the disclosure is what is mandatory. What
 * is checked instead is where they come from: check 6 fails the build on any figure the
 * assistant could not also give, because it is not in knowledge/.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const skipDirs = new Set(['node_modules', '.next', '.git'])

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    if (skipDirs.has(entry)) continue
    const p = join(dir, entry)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (['.tsx', '.ts'].includes(extname(p))) out.push(p)
  }
  return out
}

const files = ['app', 'components'].flatMap((r) => walk(r))
const failures = []

// 1. The banner itself, by its exact words.
const banner = readFileSync('components/disclosure-banner.tsx', 'utf8')
if (!/Fictional HoverBot demonstration/.test(banner)) {
  failures.push('components/disclosure-banner.tsx no longer carries "Fictional HoverBot demonstration"')
}
if (!/Kestrel & Kit is not a real store/.test(banner)) {
  failures.push('components/disclosure-banner.tsx no longer says Kestrel & Kit is not a real store')
}

// 2. It has to actually be rendered. A banner that exists and is not mounted is the same as
//    no banner, and is the easier mistake to make.
const layout = readFileSync('app/layout.tsx', 'utf8')
if (!/<DisclosureBanner\s*\/>/.test(layout)) {
  failures.push('app/layout.tsx does not render <DisclosureBanner />')
}

// 3. The header must not become sticky. A sticky header on a sibling demo covered its
//    disclosure banner completely, and nothing in the markup showed it.
const header = readFileSync('components/site-header.tsx', 'utf8')
const stickyClass = header
  .split('\n')
  .filter((l) => /className\s*=/.test(l))
  .some((l) => /["'`\s](sticky|fixed)[\s"'`]/.test(l))
if (stickyClass) {
  failures.push('components/site-header.tsx uses a sticky/fixed class, which can cover the disclosure banner')
}

// 4. No invented evidence. A demo may invent a company; it may not invent proof.
const bannedPatterns = [
  [/\btestimonial/i, 'a testimonial'],
  [/\btrusted by\b/i, 'a "trusted by" claim'],
  [/\b\d+(,\d{3})*\+?\s+(happy\s+)?(customers|households|homes|clients|shoppers|orders)\b/i, 'a customer count'],
  [/\b\d(\.\d)?\s*(\/\s*5|stars?)\b/i, 'a star rating'],
  [/\bas seen (in|on)\b/i, 'a press mention'],
]
for (const f of files) {
  const text = readFileSync(f, 'utf8')
  for (const [i, line] of text.split('\n').entries()) {
    if (/bannedPatterns|a customer count|a star rating/.test(line)) continue
    for (const [re, what] of bannedPatterns) {
      if (re.test(line)) failures.push(`${f}:${i + 1} introduces ${what}: ${line.trim().slice(0, 80)}`)
    }
  }
}

// 5. What search engines and language models are told.
const seo = readFileSync('lib/seo.ts', 'utf8')
if (!/SITE_TITLE\s*=\s*"[^"]*\bDemo\b/i.test(seo)) {
  failures.push('lib/seo.ts: SITE_TITLE no longer says this is a demo')
}
if (!/SITE_DESCRIPTION\s*=\s*\n?\s*"[^"]*\bfictional\b/i.test(seo)) {
  failures.push('lib/seo.ts: SITE_DESCRIPTION no longer says Kestrel & Kit is fictional')
}
// Every page is indexable since HOV-1224 and each one carries its own structured data (lib/pages.ts,
// components/json-ld.tsx), so the type check covers all of lib/ and every page, not only lib/seo.ts.
const typed = ['lib/seo.ts', ...walk('lib').filter((f) => f !== 'lib/seo.ts'), ...files]
for (const f of typed) {
  const text = readFileSync(f, 'utf8')
  // Product is allowed since HOV-1383 (Vitaly, 2026-12-12), on a style's own page only, and lib/seo.ts
  // refuses one whose description does not say the shop is fictional. What stays forbidden is anything
  // that says a style can be bought or has been rated, and anything that gives the shop an address.
  for (const type of ['LocalBusiness', 'Store', 'ClothingStore', 'HobbyShop', 'Offer', 'AggregateOffer', 'AggregateRating', 'Review', 'PostalAddress']) {
    if (new RegExp(`"@type":\\s*"${type}"`).test(text)) {
      failures.push(`${f}: structured data of type ${type} presents an invented company as a real one`)
    }
  }
}
const llms = readFileSync('public/llms.txt', 'utf8')
if (!/fictional/i.test(llms.split('\n').slice(0, 4).join('\n'))) {
  failures.push('public/llms.txt must say Kestrel & Kit is fictional in its opening summary')
}
if (/noindex/i.test(llms)) {
  failures.push('public/llms.txt still says pages are noindex; every content page is indexable since HOV-1224')
}
// /llms-full.txt is built from the site's data (app/llms-full.txt/route.ts). It must open with the
// same disclosure, and a static copy in public/ would shadow it and drift.
const llmsFull = readFileSync('app/llms-full.txt/route.ts', 'utf8')
if (!/Kestrel & Kit Collectibles is a fictional/.test(llmsFull) || !/Kestrel & Kit is not a real business/.test(llmsFull)) {
  failures.push('app/llms-full.txt/route.ts must open with the disclosure that Kestrel & Kit is fictional')
}
try {
  statSync('public/llms-full.txt')
  failures.push('public/llms-full.txt exists next to app/llms-full.txt/route.ts; keep the route only')
} catch {}

// 5b. Search snippet lengths (HOV-1224). Computed titles are checked when the site builds
//     (lib/pages.ts); the titles typed as text are checked here, so neither can grow past 60.
const typedTitle = (text) => [...text.matchAll(/\btitle:\s*"([^"]+)"/g)].map((m) => m[1])
for (const f of files) {
  for (const t of typedTitle(readFileSync(f, 'utf8'))) {
    if (t.length > 60) failures.push(`${f}: title "${t}" is ${t.length} characters, over 60`)
  }
}
const siteTitle = seo.match(/SITE_TITLE\s*=\s*"([^"]+)"/)?.[1] ?? ''
if (siteTitle.length > 60) failures.push(`lib/seo.ts: SITE_TITLE is ${siteTitle.length} characters, over 60`)
const siteDescription = seo.match(/SITE_DESCRIPTION\s*=\s*\n?\s*"([^"]+)"/)?.[1] ?? ''
if (siteDescription.length < 70 || siteDescription.length > 160) {
  failures.push(`lib/seo.ts: SITE_DESCRIPTION is ${siteDescription.length} characters, not 70 to 160`)
}

// 6. Every figure on the site is one the assistant has too.
const knowledge = readdirSync('knowledge')
  .filter((f) => /^\d\d-.*\.md$/.test(f))
  .map((f) => readFileSync(join('knowledge', f), 'utf8'))
  .join('\n')
  .replace(/(\d),(\d{3})/g, '$1$2')
const known = new Set(knowledge.match(/\d+(\.\d+)?/g) ?? [])

const catalogue = readFileSync('lib/catalogue.ts', 'utf8')
for (const [i, line] of catalogue.split('\n').entries()) {
  if (/^\s*(\/\/|\*|\/\*)/.test(line)) continue
  const code = line.replace(/"[^"]*"/g, '""')
  for (const n of code.match(/\b\d+(\.\d+)?\b/g) ?? []) {
    if (!known.has(n)) failures.push(`lib/catalogue.ts:${i + 1} has ${n}, which is not in knowledge/: ${line.trim().slice(0, 70)}`)
  }
}
// lib/ too (HOV-1224): the FAQ and the page tables moved there so /llms-full.txt can read them.
for (const f of [...files, ...walk('lib')]) {
  const text = readFileSync(f, 'utf8')
  for (const [i, line] of text.split('\n').entries()) {
    const figures = [
      ...(line.match(/\$\d[\d,]*(\.\d+)?/g) ?? []).map((m) => [m, m.slice(1).replace(/,/g, '')]),
      ...(line.match(/\b\d+(\.\d+)? ?cm\b/g) ?? []).map((m) => [m, m.replace(/ ?cm/, '')]),
    ]
    for (const [shown, n] of figures) {
      if (!known.has(n)) failures.push(`${f}:${i + 1} shows ${shown}, which is not in knowledge/: ${line.trim().slice(0, 70)}`)
    }
  }
}

if (failures.length) {
  console.error('\nFiction disclosure check FAILED:\n')
  for (const f of failures) console.error('  - ' + f)
  console.error('\nSee knowledge/README.md for why these rules exist.\n')
  process.exit(1)
}
console.log('Fiction disclosure check passed.')
