import type { Metadata } from "next";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sources",
  description:
    "Public sources used by Chicago Lead Pipe Guide for Chicago and Aurora lead service line costs, programs, and safety steps.",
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
