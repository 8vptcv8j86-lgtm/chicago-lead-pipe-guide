export const SITE_NAME = "Chicago Lead Pipe Guide";
export const SITE_TAGLINE = "Independent Guide for Chicago & Aurora Homeowners";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://chicago-lead-pipe-guide.vercel.app"
).replace(/\/+$/, "");

export function canonicalUrl(path: string): string {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const NAV = [
  { href: "/chicago-cost", label: "Chicago costs" },
  { href: "/check-your-pipe", label: "Check your pipe" },
  { href: "/chicago-programs", label: "Chicago programs" },
  { href: "/aurora", label: "Aurora" },
  { href: "/timeline-financing", label: "Timeline & financing" },
  { href: "/get-quotes", label: "Get quotes" },
] as const;

export const LINKS = {
  chicagoInventory: "https://sli.chicagowaterquality.org/",
  auroraHub: "https://lead-service-cityofaurora.hub.arcgis.com/",
  hip: "https://www.leadsafechicago.org/homeowner-initiated-program",
  leadSafeReplacement: "https://www.leadsafechicago.org/lead-service-line-replacement",
  equity: "https://www.leadsafechicago.org/equity-lead-service-line-replacement-program",
  breaks: "https://www.leadsafechicago.org/breaks-and-leaks-replacement-program",
  chicagoWater: "https://www.leadsafechicago.org/water",
  chicagoResources: "https://www.leadsafechicago.org/resources",
  idph: "https://dph.illinois.gov/topics-services/environmental-health-protection/lead-in-water/lead-service-lines.html",
  auroraWater: "https://www.aurora.il.us/City-Services/Water-and-Sewer/Water/Lead-in-Drinking-Water",
  auroraNews:
    "https://www.aurora.il.us/News-articles/City-Leads-Efforts-On-Lead-In-Drinking-Water-Replacement-Progress",
  auroraNotice: "https://yourvoice.aurora.il.us/leadnotice",
  waterQuality: "https://www.chicagowaterquality.org/",
  icn: "https://insideclimatenews.org/news/30062026/chicago-lead-pipe-replacement-cost/",
  wbez: "https://www.wbez.org/environment/2025/06/26/chicago-toxic-lead-service-line-pipes-replacement-delayed-biden-trump",
  axios: "https://www.axios.com/local/chicago/2026/08/03/chicago-has-no-plan-to-reduce-lead-removal-charges",
  contractorRange: "https://chicagolakerepiping.com/guide/lead-service-line-replacement-cost-chicago/",
  epaTap: "https://www.epa.gov/ground-water-and-drinking-water/protect-your-tap-quick-check-lead-0",
} as const;
