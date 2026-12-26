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
  iepaLsl: "https://epa.illinois.gov/topics/drinking-water/public-water-users/lead-service-line-information.html",
  evanstonLslr: "https://www.evanstonleadreplacement.org/",
  evanstonHomeowner: "https://www.evanstonleadreplacement.org/the-homeowner-initiated-lslr",
  evanstonPilot:
    "https://cityofevanston.org/departments/public_works/plans_programs/private-side_lslr_pilot.php",
  evanstonWater:
    "https://www.cityofevanston.org/departments/public_works/water_sewer_service/lead_in_drinking_water.php",
  evanstonMap:
    "https://evanston.maps.arcgis.com/apps/webappviewer/index.html?id=4da43f5f440d46cc8c330c69666e99fe",
  evanstonWaterMain: "https://www.evanstonleadreplacement.org/2026-annual-water-main-project",
  evanstonAnnual: "https://www.evanstonleadreplacement.org/annual-lslr-project",
  evanstonPlan:
    "https://www.evanstonleadreplacement.org/_files/ugd/4a4643_582bf03a8b5d46039c72588860579eeb.pdf",
  oakParkReplacements: "https://leadfreeoakpark.com/lead-service-line-replacements/",
  oakParkInventory: "https://leadfreeoakpark.com/village-wide-inventory/",
  oakParkTesting: "https://leadfreeoakpark.com/water-treatment-testing/",
  oakParkPlan:
    "https://www.oak-park.us/files/assets/oakpark/v/2/public-works/water-amp-sewer/lslr-plan-oak-park-draft-2026-submittal.pdf",
  oakParkMemo:
    "https://www.oak-park.us/files/assets/oakpark/v/1/village-manager/memos-to-the-village-president/2026/io-2026-04-24-lead-service-line-replacement-program.pdf",
  oakParkPilot:
    "https://oak-park.legistar.com/LegislationDetail.aspx?ID=8000855&GUID=F823F5C6-C473-43B4-8734-486FCF4535FD",
  oakParkMinutes:
    "https://oak-park.legistar.com/View.ashx?M=M&ID=1401725&GUID=CEFCA86A-91EA-4A42-B8F6-4F95CC2EADC4",
} as const;

export const SUBURB_GUIDES = [
  { href: "/aurora", label: "Aurora" },
  { href: "/evanston", label: "Evanston" },
  { href: "/oak-park", label: "Oak Park" },
] as const;
