import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aurora, IL lead service line guide",
  description:
    "Aurora, Illinois lead service line inventory, the 2027 replacement mandate, city-side and private-side rules, and what a lead notice letter means.",
  alternates: { canonical: "/aurora" },
};

const faqs = [
  {
    question: "How many lead service lines does Aurora have?",
    answer:
      "City figures differ by date and definition. The City of Aurora’s April 2026 replacement plan lists 16,156 lead service lines. The city’s drinking-water page says approximately 16,200. The city’s ArcGIS hub says approximately 17,300 lead lines. Public summaries of the EPA inventory for the third quarter of 2026 list 16,063 lead lines.",
  },
  {
    question: "When must Aurora start replacing lead lines?",
    answer:
      "Aurora’s lead service line hub says mandated replacement must commence no later than January 2027 and progress at 3 percent per year until 2060. The city’s drinking-water page says that pace is about 700 lines a year.",
  },
];

export default function AuroraPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <header className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Aurora, Illinois</p>
          <h1>Aurora lead pipe guide</h1>
          <p className="lede">
            Aurora still has thousands of lead service lines. The city replaces lines during
            construction and maintenance, and state-mandated replacement is set to start by January
            2027. A homeowner can also pay to replace the private portion sooner.
          </p>
        </div>
      </header>
      <div className="wrap prose section">
        <h2>The inventory, with the city’s own figures</h2>
        <ul>
          <li>
            The City of Aurora’s Lead Service Line Replacement Plan, updated April 2026, lists
            16,156 lead service lines out of 50,440 connections.
          </li>
          <li>
            The city’s Lead in Drinking Water page says there are approximately 16,200 lead service
            lines.
          </li>
          <li>
            The city’s ArcGIS hub says there are approximately 17,300 lead lines. That hub also
            says inventory counts change as materials are confirmed or replaced.
          </li>
          <li>
            Public summaries of EPA service-line inventory data for the third quarter of 2026 list
            16,063 lead service lines for Aurora’s water system. That figure is close to the city’s
            April 2026 plan count, and it is not the number printed on every city page.
          </li>
          <li>
            An August 17, 2026 city news article says that since 2018 the city has replaced 3,549
            lead service lines.{" "}
            <a href={LINKS.auroraNews}>City replacement progress article</a>.
          </li>
        </ul>
        <p>
          The ArcGIS hub says mandated work must commence no later than January 2027 and progress
          at 3% per year until 2060. The drinking-water page says that is about 700 service lines
          each year, and that the city cannot guarantee a given line will be replaced in the next
          several years. One sentence on that same city page says the city is obligated to replace
          approximately 10% of lead lines starting in 2027. The hub, the April 2026 plan, and the
          August 2026 news article all state the 3% annual pace. Confirm the current schedule with
          the city.
        </p>

        <h2>City side and private side</h2>
        <p>
          Aurora’s April 2026 plan says city ordinance gives the property owner ownership of the
          entire service line from the water main tap to the water meter. The city keeps the right
          to repair, replace, and restore public infrastructure in the right-of-way. The plan calls
          the segment from the main to the shut-off valve the street-side connection, and the
          segment from the shut-off valve to the meter the house-side connection.
        </p>
        <p>
          The city’s drinking-water page says a homeowner may replace the portion on private
          property at their own expense. It typically costs the homeowner $4,000 to $6,000 to
          replace that portion. If the homeowner does that, the city says it will replace the
          section from the shut-off valve, the B-box, to the water main within 30 days at its own
          expense. The August 2026 news article describes the same split: the customer may replace
          from the meter to the curb stop, the city provides a filtration device before that work,
          and the city then schedules the curb-stop-to-main replacement within 30 days, weather
          permitting.
        </p>
        <p>
          The news article also says the city replaces lead service lines at no cost to the
          customer when a disturbance occurs, such as maintenance or underground infrastructure
          work, and when a test shows lead above the action level.
        </p>
        <p className="note">
          Illinois generally prohibits partial lead service line replacement. Aurora’s homeowner
          path is a private-side replacement followed by the city’s street-side replacement, not a
          permanent partial line. Ask the city and a licensed plumber how that sequence is
          permitted for your address.
        </p>

        <h2>Check your address</h2>
        <ol className="steps">
          <li>
            Open the{" "}
            <a href={LINKS.auroraHub}>Aurora Lead Service Line Hub</a> and look up the address on
            the map.
          </li>
          <li>
            You can also use{" "}
            <a href={LINKS.auroraNotice}>yourvoice.aurora.il.us/leadnotice</a>, which the city
            describes as a map for lead, unknown, galvanized, and lead-connector status.
          </li>
          <li>
            If the record is unknown, the city asks residents to complete the material survey. An
            unknown line is treated as lead-containing until it is identified.
          </li>
          <li>
            Questions: Engineering Division, 630-256-3200 or waterlines@aurora.il.us.
          </li>
        </ol>

        <h2>If you receive a 2026 or 2027 lead notice</h2>
        <p>
          Aurora says annual letters follow the inventory submitted to the Illinois EPA. A letter
          means the city believes the property is served or was served by a lead line. It does not
          mean the treatment plant water contains lead, and it is not by itself a tap-water test
          result. Aurora reported a Lead and Copper Rule action level exceedance based on sampling
          from January 1 through June 30, 2025. The city says that exceedance is a statistical
          result from sampled homes, not a finding that every tap contains lead.
        </p>
        <ul>
          <li>Look up the address and, if you can, check the pipe where it enters the house.</li>
          <li>Use cold water for drinking and cooking. Boiling does not remove lead.</li>
          <li>Flush after water has sat for 6 hours or more.</li>
          <li>Use a filter certified to NSF/ANSI 53 for lead reduction.</li>
          <li>Clean faucet aerators monthly.</li>
          <li>
            Aurora lists First Environmental Laboratory in Naperville and Eurofins Eaton Analytical
            for water testing. The ArcGIS hub says certified lab tests typically cost $40 to $50.
          </li>
        </ul>
        <p>
          Official pages:{" "}
          <a href={LINKS.auroraWater}>Lead in Drinking Water</a> and{" "}
          <a href={LINKS.auroraNews}>replacement progress</a>.
        </p>
        <div className="cta-row">
          <Link className="button" href="/get-quotes">
            Request a licensed plumber quote
          </Link>
          <Link className="button button-secondary" href="/check-your-pipe">
            How to check the pipe
          </Link>
        </div>
        <Faq items={faqs} />
      </div>
    </>
  );
}
