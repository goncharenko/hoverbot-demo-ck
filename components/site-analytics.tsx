/*
 * Google Analytics 4 and Microsoft Clarity, for the HoverBot demo sites.
 *
 * One GA4 stream is shared by demo.hoverbot.ai and every demoN site. GA4 keeps its cookie on
 * hoverbot.ai, so a visitor who opens a demo from the hub stays one session, and the hostname
 * tells the sites apart in every report. Clarity records the session for replay and heatmaps;
 * the `site` tag is what to filter on there.
 *
 * Both ids are public: they are in the page source of every site that uses them. They are
 * defaults, not configuration that has to exist, because the two demos that waited for an
 * environment variable collected nothing for a month. Set NEXT_PUBLIC_GA_ID or
 * NEXT_PUBLIC_CLARITY_PROJECT_ID in Vercel to point a site at its own property.
 *
 * Nothing loads unless the page is served from hoverbot.ai, so local runs, tests and preview
 * deployments on vercel.app never reach either property.
 *
 * A plain inline <script>, not next/script: the queue shim has to exist before gtag.js runs,
 * and it must push the `arguments` object, which is the only thing gtag.js treats as a command.
 */

const GA_ID = (process.env.NEXT_PUBLIC_GA_ID || "").trim()
const CLARITY_ID = (process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "").trim()

const ID_PATTERN = /^[A-Za-z0-9-]+$/

export default function SiteAnalytics({ site }: { site: string }) {
  const ga = ID_PATTERN.test(GA_ID) ? GA_ID : ""
  const clarity = ID_PATTERN.test(CLARITY_ID) ? CLARITY_ID : ""
  if (!ga && !clarity) return null

  const script = `(function(){
  if(!/(^|\\.)hoverbot\\.ai$/.test(location.hostname))return;
  var ga=${JSON.stringify(ga)},cl=${JSON.stringify(clarity)},site=${JSON.stringify(site)};
  if(ga){
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    window.gtag('js',new Date());
    window.gtag('config',ga,{allow_google_signals:false,allow_ad_personalization_signals:false});
    var g=document.createElement('script');g.async=true;
    g.src='https://www.googletagmanager.com/gtag/js?id='+ga;
    document.head.appendChild(g);
  }
  if(cl){
    window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments);};
    var c=document.createElement('script');c.async=true;
    c.src='https://www.clarity.ms/tag/'+cl;
    document.head.appendChild(c);
    window.clarity('set','site',site);
  }
})();`

  return <script id="hb-site-analytics" dangerouslySetInnerHTML={{ __html: script }} />
}
