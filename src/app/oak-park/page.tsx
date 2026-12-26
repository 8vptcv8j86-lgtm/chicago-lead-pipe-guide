import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import { LINKS, SITE_NAME } from "@/lib/site";

const title = "Oak Park, IL lead service line replacement guide";
const description =
  "Oak Park, Illinois lead service line replacement: the Village Lead Abatement Program, the paused low-income grant, the 2026 pilot loan, permits, inventory lookup, and cost context.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/oak-park" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/oak-park",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Chicago Lead Pipe Guide",
      },
    ],
  },
};

const faqs = [
  {
    question: "Does Oak Park replace the Village side of a lead service line for free?",
    answer:
      "For eligible residential properties, yes. Under the Village’s Lead Abatement Program, when a residential property owner upgrades the whole water service and the line in the Village right of way, from the main to the b-box, is lead, the Village constructs a new 1 inch water service, or the equivalent size of the existing line, from the water main up to and including a new b-box, at no expense to the property owner.",
  },
  {
    question: "Is the Oak Park low-income lead service line grant available?",
    answer:
      "Not currently. The Village’s LeadFreeOakPark.com replacements page says the Lead Water Service Replacement Grant, funded by HUD Community Development Block Grant money, is paused for the 2026 project year. At the May 5, 2026 Village Board meeting, staff said the earlier CDBG assistance could be restarted to provide up to $5,000 in grant support for households under 80% of area median income, and that about $40,000 in unspent CDBG funds could assist roughly eight to ten households. Ask the Village whether it has restarted.",
  },
  {
    question: "Does Oak Park offer a loan for private-side replacement?",
    answer:
      "On May 5, 2026, the Village Board adopted Resolution 26-202, approving a 2026 Lead Service Line Replacement Pilot Program with a budget amendment not to exceed $607,500. The meeting minutes describe a low-interest installment loan for private-side replacement, especially for homeowners affected by the 2026 Water & Sewer Improvement Project, at 2.1% interest over 72 months, billed through the water bill. The pilot was approved for 2026, so confirm with the Village whether it is still open and whether your address qualifies.",
  },
  {
    question: "How do I check my Oak Park service line material?",
    answer:
      "Use the Village-wide inventory on LeadFreeOakPark.com, which links to an interactive map showing service line material on the public and private side. If your record is unknown, the Village asks you to schedule an in-home inspection or complete its Water Service Line Survey.",
  },
  {
    question: "Is this an official Village of Oak Park website?",
    answer:
      "No. Chicago Lead Pipe Guide is an independent homeowner information and plumber-matching guide. It is not affiliated with the Village of Oak Park. Confirm program rules and eligibility on the official Village pages linked here.",
  },
];

export default function OakParkPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <header className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Oak Park, Illinois</p>
          <h1>Oak Park lead service line replacement guide</h1>
          <p className="lede">
            Oak Park property owners pay to replace the private side of a lead service line. When a
            residential owner upgrades the whole service, the Village’s Lead Abatement Program
            replaces the Village side at no expense to the owner. The Village’s low-income grant is
            paused for 2026, and a 2026 pilot loan was approved for private-side costs.
          </p>
        </div>
      </header>
      <div className="wrap prose section">
        <p className="note">
          Independent homeowner guide. Chicago Lead Pipe Guide is not an official government or
          municipal website and is not affiliated with the Village of Oak Park. Program details
          below come from official Village of Oak Park pages and records checked in December
          2026. Confirm current rules with the Village before you apply or sign a contract.
        </p>

        <h2>How many lead service lines Oak Park has</h2>
        <p>
          A Village staff memo dated April 24, 2026 says the Village’s most recent inventory update
          determined that approximately 8,736 service lines require either partial or full service
          line replacement, and that approximately 2,845 service lines need further two-point
          verification to confirm the material on the public or private side. The Village’s draft
          Lead Service Line Replacement Plan, updated April 2026, says the Village has 12,545
          water service lines.
        </p>
        <p>
          The Village says it stopped using lead materials in 1973. Depending on the age of a home,
          or whether major renovations were done after 1973, its water service could be lead,
          galvanized steel, copper, or a combination.
        </p>
        <p>
          The draft plan says the Village will need to replace a minimum of 490 water service lines
          each year to meet the federal Lead and Copper Rule Improvements rate, and that the
          Village has determined this rate of replacement is not achievable in a fiduciary responsible manner. The
          plan says the Village will continue replacing lead lines within Capital Improvement Plan
          projects, where appropriate, and through its Lead Abatement Program. A December 8,
          2026 Village agenda summary says approximately 30 to 50 service lines are replaced
          annually under that program.
        </p>

        <h2>Village side and private side</h2>
        <p>
          The draft plan describes the public side as running from the water main to the b-box, the
          exterior shutoff valve, and the private side as running from the b-box into the building.
          It describes the Village side as Village owned and maintained and the private side as
          property owner owned and maintained.
        </p>
        <p>
          The Village’s FAQ says property owners are responsible for the cost of replacing the
          service line from the shutoff valve in the parkway to the house. The Village will change
          the service line from the shutoff valve to the Village’s water main if needed, and restore
          the pavement, at no cost to the resident.
        </p>

        <h2>Lead Abatement Program</h2>
        <p>
          The Village’s replacements page says the Lead Abatement Program is for residential
          properties, single family or multi-unit, that elect to upgrade their whole water service and
          have a lead water service line in the Village right of way, from the main to the b-box.
        </p>
        <ul>
          <li>
            The Village constructs, at no expense to the property owner, a new 1 inch water
            service, or the equivalent size of the existing line, from the water main up to and
            including a new b-box in the parkway, approximately 2 feet behind the back of curb.
          </li>
          <li>
            If a larger diameter is requested, the property owner pays the extra material cost above
            a 1 inch or existing-size service.
          </li>
          <li>
            The program applies to lead water services up to 2 inches in diameter. If an owner
            upsizes to larger than 2 inches, the owner pays for and replaces the entire service.
          </li>
          <li>
            If the Village side is already 1 inch copper or another approved material, the owner is
            responsible for the new service up to the water main, including the tap and
            disconnection fees, and for street, curb, sidewalk, and parkway restoration.
          </li>
          <li>Commercial properties do not qualify.</li>
        </ul>
        <p>
          A December 8, 2026 Village agenda summary says replacements are coordinated with
          property owners and their plumbing contractors when the privately owned portion of a
          lead service line is upgraded, and that the program also includes full replacements
          associated with emergency repairs where required by law. Questions: Public Works,
          708-358-5700 or publicworks@oak-park.us.
        </p>

        <h2>Low-income grant: paused for 2026</h2>
        <p>
          The Village developed a Lead Water Service Replacement Grant to replace lead or
          galvanized steel water pipes with 1 inch copper for low-income residents, funded by the
          HUD Community Development Block Grant program, with the Village hiring and
          overseeing the contractor. The replacements page says this program is currently paused
          for the 2026 project year and that updates will be provided when available. The draft plan
          says the Village paused the CDBG program after 2025 after learning that future projects
          would be subject to lead abatement threshold requirements.
        </p>
        <p>
          The May 5, 2026 Village Board minutes record staff saying the earlier CDBG assistance
          could be restarted to provide up to $5,000 in grant support for households under 80% of
          area median income, with about $40,000 in unspent CDBG funds, enough for roughly
          eight to ten households. The grant page still lists the program as paused, so ask before
          relying on it. Grant questions: 708-358-5413 or housing@oak-park.us.
        </p>

        <h2>2026 pilot installment loan</h2>
        <p>
          On May 5, 2026, the Village Board adopted{" "}
          <a href={LINKS.oakParkPilot}>Resolution 26-202</a>, approving a Lead Service Line
          Replacement Pilot Program in 2026 and a budget amendment not to exceed $607,500.
          The agenda summary describes a low-interest installment loan billed directly to residents
          through their water bills, proposed for that year and specifically targeting properties
          impacted by the Water &amp; Sewer Improvement projects.
        </p>
        <p>
          The meeting minutes describe the loan as carrying a 2.1% interest rate over 72 months.
          Staff said homeowners who use the Village’s contractor would have their private-side cost
          fully covered by the loan, while the public side would continue to be replaced at no cost
          under the existing abatement program. Staff also said the rate is set under state law and
          is recalculated each July 1.
        </p>
        <p className="note">
          The resolution approved a pilot for 2026 aimed at properties in that year’s improvement
          projects. It is not a standing village-wide loan offer. Confirm with Public Works whether
          the pilot is still available, whether it continues in 2027, and whether your address
          qualifies.
        </p>

        <h2>Permits and notice</h2>
        <p>
          The draft plan says a property owner planning to replace a lead or galvanized-requiring-
          replacement service line must notify the Village at least 45 days before starting work, and
          that the Village requires a permit for water service line replacements, which can be
          started by contacting the Permits &amp; Development Division.
        </p>

        <h2>Filters and testing</h2>
        <p>
          The draft plan says that at the time of a public-side replacement, the Village will provide
          a point-of-use or pitcher filter meeting NSF/ANSI 53 and NSF/ANSI 42 that provides up
          to 6 months of filtration, and will offer to have the property’s water sampled for lead in
          the next 3 to 6 months.
        </p>
        <p>
          The Village’s testing page says the Village of Oak Park does not offer lead sampling. It
          points residents to certified laboratories and says tests cost between $15 and $100,
          according to the U.S. EPA. The Village reported a 2024 90th percentile lead result of 3.83
          parts per billion, below the EPA action level of 15 parts per billion.
        </p>

        <h2>What replacement may cost</h2>
        <p>
          The Village’s draft plan uses an average construction cost of $12,000 to $15,000 for a full
          water service line replacement, from the water main to inside the property, based on
          replacements completed in the Chicagoland area during 2024 and 2025. That is a planning
          average for a full replacement, not a homeowner quote for the private side. Private-side
          cost depends on length, access, and restoration. Get written estimates from licensed
          plumbers, and ask the Village which assistance, if any, applies to your address.
        </p>

        <h2>Check your address</h2>
        <ol className="steps">
          <li>
            Open the{" "}
            <a href={LINKS.oakParkInventory}>Village-wide inventory page</a> and use the
            interactive map to look up your address.
          </li>
          <li>
            If the material is unknown, schedule an in-home inspection or complete the Village’s
            Water Service Line Survey.
          </li>
          <li>
            Ask Public Works whether the Lead Abatement Program, the paused grant, or the pilot
            loan applies to your property.
          </li>
          <li>Questions: 708-358-5700 or publicworks@oak-park.us.</li>
        </ol>

        <h2>Official Oak Park sources</h2>
        <ul>
          <li>
            <a href={LINKS.oakParkReplacements}>LeadFreeOakPark.com lead service line replacements</a>
          </li>
          <li>
            <a href={LINKS.oakParkInventory}>Village-wide inventory</a>
          </li>
          <li>
            <a href={LINKS.oakParkPlan}>Draft Lead Service Line Replacement Plan, April 2026</a>
          </li>
          <li>
            <a href={LINKS.oakParkMemo}>Village memo on the replacement plan, April 24, 2026</a>
          </li>
          <li>
            <a href={LINKS.oakParkMinutes}>Village Board minutes, May 5, 2026</a>
          </li>
          <li>
            <a href={LINKS.oakParkTesting}>Oak Park water treatment and testing</a>
          </li>
          <li>
            <a href={LINKS.iepaLsl}>Illinois EPA lead service line information</a>
          </li>
        </ul>

        <div className="cta-row">
          <Link className="button" href="/get-quotes">
            Request a licensed plumber quote
          </Link>
          <Link className="button button-secondary" href="/check-your-pipe">
            How to check the pipe
          </Link>
        </div>
        <p>
          Nearby guides: <Link href="/evanston">Evanston lead pipe guide</Link>,{" "}
          <Link href="/chicago-programs">Chicago programs</Link>, and{" "}
          <Link href="/aurora">Aurora lead pipe guide</Link>.
        </p>
        <Faq items={faqs} />
      </div>
    </>
  );
}
