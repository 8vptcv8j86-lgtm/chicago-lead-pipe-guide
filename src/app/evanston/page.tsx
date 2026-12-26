import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import { LINKS, SITE_NAME } from "@/lib/site";

const title = "Evanston, IL lead service line replacement guide";
const description =
  "Evanston, Illinois lead service line replacement: the Homeowner-Initiated program, the $2,500 private-side reimbursement pilot, free city project replacements, and how to check your address.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/evanston" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/evanston",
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
    question: "Does Evanston replace the public side of a lead service line for free?",
    answer:
      "Yes, when a homeowner replaces the private side. The City of Evanston says that once the property owner replaces the service from the home to the parkway valve, the city replaces the lead portion from the parkway valve to the water main at no expense to the property owner. The city's drinking-water page says that city-side work could take 3 to 6 months, depending on requests and other scheduled work.",
  },
  {
    question: "What is the Evanston $2,500 private-side reimbursement?",
    answer:
      "The city's Private-Side Lead Service Line Replacement Incentive Pilot Program offers eligible homeowners a $2,500 reimbursement and waived city permit fees, which the city describes as about a $450 value. The pilot is limited to 50 participants, first come, first served. The work must be done by a licensed plumber or contractor, with required permits and inspections completed.",
  },
  {
    question: "Can Evanston replace my whole lead service line at no cost?",
    answer:
      "Only in designated project areas. The city offers a full lead service line replacement at no cost to homeowners with an existing lead service line who live in a building directly impacted by the Annual Water Main Improvement Project, and it says there is no cost to homes with an existing lead service line that are eligible for the Annual LSLR Project. Eligible owners sign a Right-of-Entry form.",
  },
  {
    question: "How do I check whether my Evanston home has a lead service line?",
    answer:
      "Use the city's Water Service Information Map and enter your address or water billing account. The city notes that the private-side material is derived from installation age or, when available, inspection data, so it indicates but does not guarantee the material of the buried line. You can also look at the pipe where it enters the house, before the meter.",
  },
  {
    question: "Is this an official City of Evanston website?",
    answer:
      "No. Chicago Lead Pipe Guide is an independent homeowner information and plumber-matching guide. It is not affiliated with the City of Evanston. Confirm program rules, eligibility, and funding on the official city pages linked here.",
  },
];

export default function EvanstonPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <header className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Evanston, Illinois</p>
          <h1>Evanston lead service line replacement guide</h1>
          <p className="lede">
            Evanston still has thousands of lead service lines. The city replaces the public side at
            no cost when a homeowner replaces the private side, runs free replacements on
            designated project blocks, and has a limited pilot that reimburses $2,500 toward an
            eligible private-side replacement.
          </p>
        </div>
      </header>
      <div className="wrap prose section">
        <p className="note">
          Independent homeowner guide. Chicago Lead Pipe Guide is not an official government or
          municipal website and is not affiliated with the City of Evanston. Program details below
          come from official City of Evanston pages checked in December 2026. Confirm current
          rules with the city before you apply or sign a contract.
        </p>

        <h2>How many lead service lines Evanston has</h2>
        <p>
          The City of Evanston’s Lead Service Line Replacement Plan, a final draft dated April 2026,
          lists 9,519 lead service lines, including galvanized lines requiring replacement, out of
          14,667 service lines, as of April 1, 2026. The same plan says the city’s latest inventory
          in March 2026 included 9,781 lead service lines, and that the city is actively replacing
          lines.
        </p>
        <p>
          The city’s replacement website says Evanston submitted a draft plan in April 2026 and will
          submit the final plan in 2027. After Illinois EPA approval, the city anticipates replacing
          5% of its water service lines each year. The April 2026 plan explains that the rate depends
          on how many lead service lines remain when the plan is approved.
        </p>

        <h2>Public side and private side</h2>
        <p>
          The city’s Lead in Drinking Water page says the city owns the portion of the service line
          between the water main and the shutoff valve in the parkway, and the property owner is
          responsible for the line between the shutoff valve and the house. The same page says that
          in homes built before 1960 the service line was constructed of lead pipe, that some lead
          pipe was still installed between 1960 and 1980, and that service lines to homes built after
          1980 were constructed of copper.
        </p>
        <p>
          If the water main on a block was replaced, the city says the public side was replaced with
          copper, but the homeowner’s portion from the house to the shutoff valve may still be lead.
        </p>

        <h2>Homeowner-Initiated replacement</h2>
        <p>
          The city’s replacement website calls the Homeowner Initiated LSLR the city’s Lead
          Abatement Program, a seasonal initiative that runs annually from April 15 through
          November 1. Under it, the property owner may replace the private side, from the home to
          the parkway valve. Once that work is completed, the city replaces the lead portion from
          the parkway to the water main at no expense to the property owner.
        </p>
        <ol className="steps">
          <li>
            Check your address on the{" "}
            <a href={LINKS.evanstonMap}>Water Service Information Map</a>.
          </li>
          <li>
            Research contractors and get estimates. The city’s FAQ says residents who start a
            voluntary replacement should begin this way.
          </li>
          <li>
            Call Tim Bartus, Water Distribution Supervisor, at 847-448-8220 and say you want to
            participate in the homeowner-initiated replacement.
          </li>
          <li>
            Hire a licensed plumber. The city’s drinking-water page says the plumber must obtain a
            permit from the Community Development Department before the work, and should
            indicate on the permit application the need to replace the shutoff valve in the parkway.
          </li>
          <li>
            After the private side and shutoff valve are replaced, the city schedules the public-side
            replacement. The drinking-water page says this could take 3 to 6 months.
          </li>
        </ol>
        <p>
          The drinking-water page says this program is only for replacing a lead water service, so
          the new service must be the same size as the existing one. If the owner increases the
          size, the owner is responsible for replacing the entire length from the home to the water
          main, because that is treated as an upgrade rather than a lead service line replacement.
        </p>
        <p>
          The city’s April 2026 plan describes a coordinated version of this work: the city installs
          the new line from the water main to the b-box, and the homeowner’s plumber has two
          days to complete the private side to the home. The plan also lists benefits that include no
          right-of-way permit required and installation of a new upgraded water meter.
        </p>

        <h2>Private-side reimbursement pilot: $2,500</h2>
        <p>
          The City of Evanston has launched a limited{" "}
          <a href={LINKS.evanstonPilot}>
            Private-Side Lead Service Line Replacement Incentive Pilot Program
          </a>
          . Eligible homeowners may receive:
        </p>
        <ul>
          <li>A $2,500 reimbursement for replacing the private-side lead service line.</li>
          <li>Waived city permit fees, which the city describes as approximately a $450 value.</li>
          <li>Faster scheduling through private contractors.</li>
        </ul>
        <p>The city says you may qualify if:</p>
        <ul>
          <li>Your property has a lead or galvanized service line.</li>
          <li>
            You are replacing the private side only, if the public side is already copper, or the
            entire service line, coordinated with the city.
          </li>
          <li>The work is completed by a licensed plumber or contractor.</li>
          <li>All required permits and inspections are completed.</li>
        </ul>
        <p>
          The pilot is limited to 50 participants, funding is first come, first served, and the city
          lists total program funding of approximately $125,000. The city’s steps are: contact the
          Water Production Bureau at 847-448-8220, apply, hire a licensed contractor, obtain the
          lead service line replacement permit with fees waived, complete the work, pass city
          inspection and close the permit, submit documentation, and receive the $2,500 payment.
          Because the pilot is capped, confirm that spots remain before you plan around the
          reimbursement.
        </p>

        <h2>Free replacements on city project blocks</h2>
        <ul>
          <li>
            <strong>Annual Water Main Improvement Project.</strong> The city says it is offering a
            full lead service line replacement at no cost to the homeowner if there is an existing
            lead service line and the homeowner lives in a building directly impacted by the 2026
            project. Only the public side is replaced if the private side is already copper. Owners
            in the designated areas sign and return a Right-of-Entry form.{" "}
            <a href={LINKS.evanstonWaterMain}>2026 Annual Water Main Project</a>.
          </li>
          <li>
            <strong>Annual LSLR Project.</strong> This project focuses on areas eligible for funding
            through the Illinois EPA State Revolving Fund. The city says there is no cost to homes
            that have an existing lead service line and are eligible to participate. Between 2025 and
            2027 the city is implementing projects focused on Census Tracts 8092 and 8096, and it
            lists the eligible blocks on its project page.{" "}
            <a href={LINKS.evanstonAnnual}>Annual LSLR Project</a>.
          </li>
        </ul>
        <p>
          The April 2026 plan says that when the city covers the full cost as part of these projects,
          the homeowner must allow the city to perform the full replacement, and homeowners are
          responsible only for interior restoration beyond installation of the new service line.
        </p>

        <h2>Filters and testing after replacement</h2>
        <p>
          For replacements tied to the annual Water Main Improvement Project and the Annual LSLR
          Project, the city says its Public Works Agency will deliver a point-of-use filter pitcher and
          two replacement cartridges, and recommends using the filter for at least 6 months. The
          city also says a test kit will be sent to check water quality 3 months after a full or
          private-side replacement. The older Lead in Drinking Water page describes post
          construction testing approximately six weeks after replacements tied to the water main
          project, so ask the city which timing applies to your project.
        </p>
        <p>
          The city’s drinking-water page says a homeowner lead test costs between $20 and $100.
          Use cold water for drinking and cooking, and flush pipes after water has sat for several
          hours. Boiling does not remove lead.
        </p>

        <h2>What the private side may cost</h2>
        <p>
          The city does not publish a homeowner price for private-side replacement. Its April 2026
          plan uses a homeowner-contracted cost of $6,000 per replacement for planning the
          Homeowner-Initiated Program, and a unit cost of $10,500 for private-side replacements in
          the Annual LSLR Project. Those are city planning figures, not quotes. Your price depends
          on the length of the line, access, the shutoff valve, and interior and yard restoration. Get
          estimates from more than one licensed plumber, as the city recommends, and ask whether
          the $2,500 pilot reimbursement is still available.
        </p>

        <h2>Official Evanston contacts and pages</h2>
        <ul>
          <li>
            <a href={LINKS.evanstonLslr}>City of Evanston Lead Service Line Replacement</a>
          </li>
          <li>
            <a href={LINKS.evanstonHomeowner}>Homeowner Initiated LSLR</a>
          </li>
          <li>
            <a href={LINKS.evanstonPilot}>Private-Side Incentive Pilot Program</a>
          </li>
          <li>
            <a href={LINKS.evanstonWater}>City of Evanston Lead in Drinking Water</a>
          </li>
          <li>
            <a href={LINKS.evanstonMap}>Water Service Information Map</a>
          </li>
          <li>
            <a href={LINKS.iepaLsl}>Illinois EPA lead service line information</a>
          </li>
        </ul>
        <p>
          Questions: LSLR Hotline 847-643-7997, 311 or 847-448-4311, or
          water@cityofevanston.org.
        </p>

        <div className="cta-row">
          <Link className="button" href="/get-quotes">
            Request a licensed plumber quote
          </Link>
          <Link className="button button-secondary" href="/check-your-pipe">
            How to check the pipe
          </Link>
        </div>
        <p>
          Nearby guides: <Link href="/chicago-programs">Chicago programs</Link>,{" "}
          <Link href="/oak-park">Oak Park lead pipe guide</Link>, and{" "}
          <Link href="/aurora">Aurora lead pipe guide</Link>.
        </p>
        <Faq items={faqs} />
      </div>
    </>
  );
}
