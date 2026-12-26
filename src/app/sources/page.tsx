import type { Metadata } from "next";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sources",
  description:
    "Public sources used by Chicago Lead Pipe Guide for Chicago, Aurora, Evanston, and Oak Park lead service line costs, programs, and safety steps.",
  alternates: { canonical: "/sources" },
};

const sources = [
  ["Chicago service line inventory", LINKS.chicagoInventory],
  ["Lead-Safe Chicago replacement programs", LINKS.leadSafeReplacement],
  ["Homeowner-Initiated Program", LINKS.hip],
  ["Equity Lead Service Line Replacement Program", LINKS.equity],
  ["Breaks and Leaks Replacement Program", LINKS.breaks],
  ["Lead-Safe Chicago water guidance", LINKS.chicagoWater],
  ["Illinois Department of Public Health lead service lines", LINKS.idph],
  ["Aurora lead service line hub", LINKS.auroraHub],
  ["City of Aurora lead in drinking water", LINKS.auroraWater],
  ["City of Aurora replacement progress, August 17, 2026", LINKS.auroraNews],
  ["Inside Climate News, June 30, 2026", LINKS.icn],
  ["WBEZ, June 26, 2025", LINKS.wbez],
  ["Axios Chicago, August 3, 2026", LINKS.axios],
  ["EPA Protect Your Tap", LINKS.epaTap],
  ["Illinois EPA lead service line information", LINKS.iepaLsl],
  ["City of Evanston Lead Service Line Replacement", LINKS.evanstonLslr],
  ["Evanston Homeowner Initiated LSLR", LINKS.evanstonHomeowner],
  ["Evanston Private-Side Lead Service Line Replacement Incentive Pilot Program", LINKS.evanstonPilot],
  ["City of Evanston Lead in Drinking Water", LINKS.evanstonWater],
  ["Evanston Water Service Information Map", LINKS.evanstonMap],
  ["Evanston 2026 Annual Water Main Project", LINKS.evanstonWaterMain],
  ["Evanston Annual LSLR Project", LINKS.evanstonAnnual],
  ["Evanston Lead Service Line Replacement Plan, April 2026 final draft", LINKS.evanstonPlan],
  ["Oak Park lead service line replacements", LINKS.oakParkReplacements],
  ["Oak Park village-wide inventory", LINKS.oakParkInventory],
  ["Oak Park draft Lead Service Line Replacement Plan, April 2026", LINKS.oakParkPlan],
  ["Oak Park memo on the replacement plan, April 24, 2026", LINKS.oakParkMemo],
  ["Oak Park Resolution 26-202, Lead Service Line Replacement Pilot Program", LINKS.oakParkPilot],
  ["Oak Park Village Board minutes, May 5, 2026", LINKS.oakParkMinutes],
  ["Oak Park water treatment and testing", LINKS.oakParkTesting],
];

export default function SourcesPage() {
  return (
    <div className="wrap prose section">
      <p className="eyebrow">Sources</p>
      <h1>Where the figures come from</h1>
      <p>
        This guide uses public city pages, state rules, and named news reports. When official pages
        disagree, the relevant guide page says so. Program details were checked against those
        pages in December 2026.
      </p>
      <ul>
        {sources.map(([label, href]) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
