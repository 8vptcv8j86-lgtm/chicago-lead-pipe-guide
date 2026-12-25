import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chicago lead service line replacement cost",
  description:
    "Realistic Chicago self-pay costs for lead service line replacement, what drives the price, and how to compare itemized plumber quotes.",
  alternates: { canonical: "/chicago-cost" },
};

const faqs = [
  {
    question: "Is $20,000 to $30,000 an official Chicago price?",
    answer:
      "No. The City of Chicago does not publish one homeowner price. The $20,000 to $30,000-plus range is the typical self-pay range reported by a local contractor in November 2026, and it matches homeowner quotes reported by Inside Climate News in June 2026.",
  },
  {
    question: "Does the permit-fee waiver cover the whole job?",
    answer:
      "No. The waiver applies to eligible city permit fees, up to $5,000 on the current Lead-Safe Chicago replacement page. The homeowner still pays the plumber for the replacement unless a free city program applies.",
  },
];

export default function ChicagoCostPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <header className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Chicago cost guide</p>
          <h1>Chicago lead service line replacement cost</h1>
          <p className="lede">
            If you hire a plumber yourself, a typical Chicago full replacement is commonly quoted
            around $20,000 to $30,000 or more. Free programs can change that number to zero for
            some households. They do not set a single city price for everyone else.
          </p>
        </div>
      </header>
      <div className="wrap prose section">
        <h2>What the public figures actually say</h2>
        <ul>
          <li>
            A Chicago contractor’s November 10, 2026 cost guide lists a typical private full
            replacement inside the city at $20,000 to $30,000+.{" "}
            <a href={LINKS.contractorRange}>Source</a>.
          </li>
          <li>
            Inside Climate News, with WBEZ and Grist, reported on June 30, 2026 that city officials
            put the average replacement cost at about $31,000. The same story reported an Avondale
            homeowner quote of $22,000 and a Hyde Park homeowner who paid nearly $25,000.{" "}
            <a href={LINKS.icn}>Source</a>.
          </li>
          <li>
            Lead-Safe Chicago describes a free Equity replacement as a $16,000 to $30,000 value.{" "}
            <a href={LINKS.leadSafeReplacement}>Source</a>.
          </li>
          <li>
            Axios reported on August 3, 2026, citing Department of Water Management figures, average
            city costs of $28,332 for a single Equity replacement, $33,784 per line on entire
            blocks, and $39,367 for leak- or break-driven replacements. Those are city program
            costs, not a homeowner invoice. <a href={LINKS.axios}>Source</a>.
          </li>
        </ul>
        <p className="note">
          Your price is the written quote for your address. Street width, the side of the street
          the main sits on, and restoration can move a quote by thousands of dollars.
        </p>

        <h2>What drives the price</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Cost driver</th>
                <th>Why it changes the quote</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Private side versus full replacement</td>
                <td>
                  Since January 2023, Illinois law generally requires a lead service line to be
                  replaced completely, public side and private side, rather than only one portion.
                  A quote that covers only the basement-to-parkway segment is not a full
                  replacement.
                </td>
              </tr>
              <tr>
                <td>Distance from the main to the house</td>
                <td>
                  The line runs from the main in the street, under the parkway and yard, and into
                  the building. A longer run, or a main on the far side of the street, adds
                  excavation and pipe.
                </td>
              </tr>
              <tr>
                <td>Sidewalk, parkway, and street restoration</td>
                <td>
                  Open-trench work disturbs concrete, lawn, and pavement. Lead-Safe Chicago notes
                  that trenchless methods can reduce surface disturbance, and that the method
                  depends on the site.
                </td>
              </tr>
              <tr>
                <td>Basement plumbing access</td>
                <td>
                  The new line has to enter the building and connect to the interior plumbing. Tight
                  mechanical rooms, finished basements, and meter location change labor.
                </td>
              </tr>
              <tr>
                <td>Water meter</td>
                <td>
                  Lead-Safe Chicago says a meter is installed if one is not already in place. Under
                  the Homeowner-Initiated Program, the city provides a free meter for the
                  contractor to install when the home does not already have one.
                </td>
              </tr>
              <tr>
                <td>Permits</td>
                <td>
                  A replacement can require permits from more than one city department. Inside
                  Climate News reported homeowners being told permits alone could cost $5,000 to
                  $7,000. Eligible Homeowner-Initiated jobs can waive city permit fees, up to
                  $5,000 on the current program page. Other agencies, such as IDOT, may still
                  charge fees.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>How to compare plumber quotes</h2>
        <p>
          Quotes vary because the path from the main to the house varies, and because some quotes
          leave out permits, restoration, or the waiver paperwork. Ask every bidder to itemize the
          same scope.
        </p>
        <ol>
          <li>Illinois plumbing license, and Chicago licensing if the house is in Chicago.</li>
          <li>Full replacement from the water main into the house, not a partial replacement.</li>
          <li>Pipe material and whether the line size stays the same.</li>
          <li>Excavation method, and what sidewalk, parkway, and street restoration is included.</li>
          <li>Basement connection, shutoff, and meter work.</li>
          <li>Permit fees listed separately, and whether the Homeowner-Initiated waiver will be filed.</li>
          <li>Who pays if the city or another agency rejects the waiver.</li>
          <li>Expected water shutoff window, cleanup, and the written flushing instructions.</li>
          <li>Payment schedule, warranty, and what happens if rock, utilities, or a longer run is found.</li>
        </ol>
        <p>
          Lead-Safe Chicago tells homeowners to use a licensed plumber and to ask screening
          questions before hiring. The official program page is{" "}
          <a href={LINKS.hip}>leadsafechicago.org/homeowner-initiated-program</a>.
        </p>
        <div className="cta-row">
          <Link className="button" href="/chicago-programs">
            See which program fits
          </Link>
          <Link className="button button-secondary" href="/get-quotes">
            Request quotes
          </Link>
        </div>
        <Faq items={faqs} />
      </div>
    </>
  );
}
