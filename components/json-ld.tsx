import { pageStructuredData } from "@/lib/pages"

// A page's own structured data, as a plain script tag so it is in the server HTML (next/script
// is not). "<" is escaped so no text in the data can close the tag early.
export default function PageJsonLd({ path }: { path: string }) {
  const json = JSON.stringify(pageStructuredData(path)).replace(/</g, "\\u003c")
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
