import DisclosureBannerShell from "hoverbot-demo-kit/components/DisclosureBannerShell"

/*
 * The disclosure banner. Chrome lives in hoverbot-demo-kit; this file keeps the fictional-company
 * sentence, which scripts/verify-fiction-disclosure.mjs greps for verbatim.
 *
 * It sits in NORMAL FLOW under the fixed demo bar, and the site header below it is deliberately
 * NOT sticky: a sticky header on a sibling demo covered its banner completely. Check it on a
 * viewport, not in the code.
 */
export default function DisclosureBanner() {
  return (
    <DisclosureBannerShell>
      <strong className="font-semibold">Fictional HoverBot demonstration.</strong>{" "}
      Kestrel & Kit is not a real store. It is a fictional shop, built by HoverBot to demo its chatbot. Every product, price, date and policy on this
      site was invented to show what a HoverBot assistant does with a real knowledge base. Nothing
      here can be ordered.
    </DisclosureBannerShell>
  )
}
