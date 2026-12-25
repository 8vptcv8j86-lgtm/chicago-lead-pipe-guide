import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chicago lead pipe programs and the permit-fee waiver",
  description:
    "Compare Chicago’s Equity, Homeowner-Initiated, Breaks and Leaks, and block replacement programs, and how the permit-fee waiver of up to $5,000 works.",
  alternates: { canonical: "/chicago-programs" },
};

const faqs = [
  {
    question: "Who files the Chicago permit-fee waiver?",
    answer:
      "Lead-Safe Chicago says the contractor notifies the Department of Buildings that the job is a lead service line replacement eligible for permit fee waivers, and can upload the water bill, a picture of the property, and the CDOT permit.",
  },
  {
    question: "Is the Equity program first come, first served?",
    answer:
      "The current Equity page says completed applications are processed in the order received, and that program size is limited by available funding. City program materials say qualifying applicants can be placed on a waiting list when funding is exceeded.",
  },
];

export default function ChicagoProgramsPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <header className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Chicago programs</p>
          <h1>Chicago programs and the permit-fee waiver</h1>
          <p className="lede">
            Chicago has more than one path. A leak, a low household income, a scheduled water-main
            job, or a homeowner who is ready to pay each lead to a different program. Confirm
            current rules on Lead-Safe Chicago before you apply.
          </p>
        </div>
      </header>
      <div className="wrap prose section">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Program</th>
                <th>Who it is for</th>
                <th>What the homeowner pays</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Equity Lead Service Line Replacement</td>
                <td>
                  Owner of the home, household income below 80% of area median income. The current
                  Equity page lists $95,900 for a family of 4. Priority for children 18 and under,
                  or elevated lead in city testing. Funding is limited.
                </td>
                <td>
                  No cost for a full replacement and a meter if approved. Lead-Safe Chicago calls
                  this a $16,000 to $30,000 value.
                </td>
              </tr>
              <tr>
                <td>Homeowner-Initiated Program</td>
                <td>
                  Residential homeowner who hires a contractor for a standalone full lead service
                  line replacement. Not available with a renovation or expansion. Commercial and
                  mixed-use properties are not eligible.
                </td>
                <td>
                  The plumber’s price, commonly reported around $20,000 to $30,000 or more, minus
                  eligible permit fees the city waives. The current replacement page says up to
                  $5,000.
                </td>
              </tr>
              <tr>
                <td>Breaks and Leaks</td>
                <td>
                  A leak or break on a lead service line, reported to 311. In effect since January
                  1, 2023.
                </td>
                <td>
                  The full lead service line replacement is free. A private-side leak repair is
                  still the owner’s plumber cost. Interior leaks more than two feet from the entry
                  point are not covered.
                </td>
              </tr>
              <tr>
                <td>Block-level replacement</td>
                <td>
                  Lead lines affected when the Department of Water Management does scheduled water
                  or sewer main work.
                </td>
                <td>Lead-Safe Chicago says this work is done for free.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Equity program: free, and limited by funding</h2>
        <p>
          The current{" "}
          <a href={LINKS.equity}>Equity program page</a> says an eligible homeowner may receive a
          free full replacement from the water main into the home, plus a free water meter. The
          listed income test is household income below 80% of area median income, $95,900 for a
          family of 4. The homeowner must live in a home they own. Applications are not complete
          until supporting documents are submitted. Completed applications are processed in the
          order received.
        </p>
        <p className="callout-warn callout">
          City pages do not all show the same income figure. The Equity page currently lists
          $95,900 for a family of 4. Other Lead-Safe Chicago pages still show older figures,
          including $83,350 and $72,800, and an older rule that required repeated test results of
          at least 15 parts per billion. Use the current Equity page, and confirm with the
          Department of Water Management at 312-744-1780 if a figure on another page disagrees.
        </p>
        <p>
          Free does not mean soon. WBEZ reported on June 26, 2025 that Chicago’s replacement plan
          aimed to finish around 2076. Axios reported on August 3, 2026 that the city had removed
          15,496 lines in five years. Equity work is also limited by annual funding, and city
          program materials describe a waiting list when qualified applications exceed that
          funding.
        </p>

        <h2>Breaks and Leaks, and block replacement</h2>
        <p>
          Since January 1, 2023, Lead-Safe Chicago says a leak or break on a lead service line
          should be reported to 311. The city inspects the line. If the leak is on the public side,
          city crews repair it. If the leak is on the private side, the owner hires a plumber to
          repair it. If the line is lead, the city schedules a full replacement of both sides. The
          two sides may be replaced on different days.{" "}
          <a href={LINKS.breaks}>Breaks and Leaks program</a>.
        </p>
        <p>
          Block-level replacement applies when scheduled main work affects lead service lines.
          Lead-Safe Chicago says that work is done for free.
        </p>

        <h2 id="permit-waiver">Permit-fee waiver: up to $5,000, if the plumber files it</h2>
        <p>
          The Homeowner-Initiated Program is for a residential homeowner who hires a contractor to
          remove the existing lead service line. The city waives permit fees for an eligible
          standalone job, attaches the new line to the water main, and provides a free water meter
          if the home does not already have one. The official page is{" "}
          <a href={LINKS.hip}>leadsafechicago.org/homeowner-initiated-program</a>.
        </p>
        <p>
          The current Lead-Safe Chicago replacement overview says the city will waive up to $5,000
          in permit fees. The Homeowner-Initiated Program page also still contains an older
          sentence that puts the savings at up to $3,100. This guide uses the up-to-$5,000 figure
          from the current replacement overview, and homeowners should confirm the waiver amount
          with the city and the plumber before signing.
        </p>
        <h3>Why the waiver is easy to lose</h3>
        <p>
          The city does not hand the waiver to the homeowner at the kitchen table. Lead-Safe
          Chicago says the contractor notifies the Department of Buildings and uploads the water
          bill, a picture of the property, and the CDOT permit. If the plumber never files that
          package, the homeowner can be billed for permit fees the program was meant to waive.
          Inside Climate News reported in June 2026 that some homeowners struggled to find a
          plumber who knew how to navigate the waiver, and that one Hyde Park household was told
          it did not qualify because the service line was upsized during the replacement.
        </p>
        <h3>How the waiver works</h3>
        <ol className="steps">
          <li>Confirm the line is lead, using the city inventory and a basement check.</li>
          <li>Hire a plumber licensed to do the work. Illinois requires authorized plumbing work on service lines.</li>
          <li>Keep the job a standalone lead service line replacement, not part of a renovation or expansion.</li>
          <li>The contractor notifies the Department of Buildings that the job is eligible for the permit-fee waiver and uploads the required documents.</li>
          <li>Meet with the contractor before work starts to review excavation and restoration.</li>
          <li>After installation, a city inspector reviews the work and Water Management connects the new line to the main.</li>
          <li>Flush as instructed, use an NSF/ANSI 53 lead filter for the first three months, and request the free follow-up water test.</li>
        </ol>
        <h3>Seven questions to ask before you sign</h3>
        <ol className="checklist">
          <li>Are you licensed to perform this lead service line replacement in Chicago, and will your company pull the permits?</li>
          <li>Will you file this job as a standalone Homeowner-Initiated lead service line replacement, separate from any renovation or expansion?</li>
          <li>Will you notify the Department of Buildings and upload the water bill, property photo, and CDOT permit for the permit-fee waiver?</li>
          <li>Does this written quote show permit fees as their own line, and does it subtract the waiver, currently described by Lead-Safe Chicago as up to $5,000?</li>
          <li>Which fees are not waived, including any IDOT or other agency charges?</li>
          <li>Will the replacement keep the existing line size, and will it run from the water main all the way into the house?</li>
          <li>If the city denies the waiver, who pays the permit fees, and is that responsibility written into the contract?</li>
        </ol>
        <p>
          Official portals:{" "}
          <a href={LINKS.leadSafeReplacement}>Lead-Safe Chicago lead service line replacement</a>
          {" "}and{" "}
          <a href={LINKS.idph}>Illinois Department of Public Health lead service line rules</a>.
        </p>
        <div className="cta-row">
          <Link className="button" href="/get-quotes">
            Request a licensed plumber quote
          </Link>
          <Link className="button button-secondary" href="/chicago-cost">
            Compare cost drivers
          </Link>
        </div>
        <Faq items={faqs} />
      </div>
    </>
  );
}
