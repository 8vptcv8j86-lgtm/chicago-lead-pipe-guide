import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lead pipe replacement timeline, excavation, and financing",
  description:
    "What Chicago and Aurora homeowners can expect on replacement day, from permits and excavation to flushing, filters, and financing questions.",
  alternates: { canonical: "/timeline-financing" },
};

const faqs = [
  {
    question: "How long is the water shut off during replacement?",
    answer:
      "The city pages reviewed for this guide do not publish one standard shutoff length. Ask the plumber to put the expected shutoff window in writing before work starts.",
  },
  {
    question: "Should I use a filter after the new line is installed?",
    answer:
      "Lead-Safe Chicago recommends filters certified to NSF/ANSI 53 to remove lead for the first three months after construction work, and says to flush according to the instructions you are given.",
  },
];

export default function TimelinePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <header className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Timeline and financing</p>
          <h1>What replacement day looks like, and how homeowners pay</h1>
          <p className="lede">
            A full replacement is a construction job from the water main to the house. The sequence
            below follows the steps Lead-Safe Chicago publishes. Dates, shutoff length, and
            restoration depend on the address and the contractor.
          </p>
        </div>
      </header>
      <div className="wrap prose section">
        <h2>Before anyone digs</h2>
        <ol className="steps">
          <li>Confirm the pipe material with the city inventory and a basement check.</li>
          <li>Decide the program path: free city work, a reported leak, or a self-paid job.</li>
          <li>
            For a Chicago self-paid job, the plumber needs permits and, if eligible, the
            Homeowner-Initiated waiver filing. Permit timing varies. Get the expected permit date
            in writing. This guide does not publish a standard permit wait, because the city pages
            reviewed here do not state one.
          </li>
          <li>
            Meet with the contractor before work starts. Lead-Safe Chicago says that meeting should
            cover how the work will be done and how much restoration will be performed.
          </li>
        </ol>

        <h2>Excavation, shutoff, meter, and restoration</h2>
        <p>
          Lead-Safe Chicago says replacement means reaching the water main and installing a new
          copper line from the main into the house. Open-trench work digs from the home through the
          parkway. Trenchless construction can cause less surface disturbance. The method depends
          on the site.
        </p>
        <ul>
          <li>Water is shut off while the old line is disconnected and the new line is connected. Ask for the shutoff window in writing.</li>
          <li>A city inspector reviews the installation. In Chicago, Water Management staff connect the new line to the main.</li>
          <li>A meter is installed if the home does not already have one. Chicago’s Homeowner-Initiated Program provides that meter at no charge when none is in place.</li>
          <li>Public and private sides may be finished on different days. Lead-Safe Chicago says this can happen under the Breaks and Leaks program.</li>
          <li>Restoration of lawn, parkway, sidewalk, or street should be written into the contract, including who returns if the patch settles.</li>
        </ul>

        <h2>After the water is back on</h2>
        <ul>
          <li>Flush according to the instructions left by the city or the plumber. Chicago’s standing advice is to run cold water for at least 5 minutes after 6 hours without use.</li>
          <li>Use only cold water for drinking and cooking. Boiling does not remove lead.</li>
          <li>Lead-Safe Chicago recommends an NSF/ANSI 53 filter certified to remove lead for the first three months after construction.</li>
          <li>Chicago offers free follow-up lead testing through 311 or chicagowaterquality.org.</li>
          <li>Clean aerators, because construction can loosen particles that collect on the screens.</li>
        </ul>

        <h2>Financing options homeowners actually use</h2>
        <p>
          This guide does not endorse a lender, and it does not quote interest rates. The options
          below are the categories homeowners commonly compare. Terms come from the lender or the
          plumber, not from this site.
        </p>
        <ul>
          <li>
            <strong>City or program assistance.</strong> In Chicago, Equity, Breaks and Leaks, and
            block replacement can make the replacement free for eligible homes. The
            Homeowner-Initiated waiver can reduce permit fees. In Aurora, city-initiated
            replacement is eventually free, and a homeowner who replaces the private side first is
            quoted a typical private-side cost of $4,000 to $6,000.
          </li>
          <li>
            <strong>Home equity or a HELOC.</strong> Some owners borrow against the house. Compare
            the rate, fees, and what happens if the quote rises after excavation.
          </li>
          <li>
            <strong>Plumber financing.</strong> Some contractors offer payment plans. Read the
            lender’s contract separately from the plumbing contract.
          </li>
          <li>
            <strong>Cash or savings.</strong> A paid-in-full quote should still itemize permits,
            restoration, and the waiver.
          </li>
        </ul>
        <p>
          Aurora’s April 2026 replacement plan describes an earlier city program that included a
          homeowner loan for house-side replacement. The plan says the city later changed that
          program and reimbursed homeowners who had paid under the old policy. Do not assume that
          older loan is still offered. Ask Aurora Engineering what assistance is available now.
        </p>

        <h2>Questions to ask before you sign</h2>
        <ol>
          <li>Is the contractor using an Illinois plumbing license, and who is the license holder on the permit?</li>
          <li>Does the price cover the full line from the main into the house?</li>
          <li>What restoration is included, and what is excluded?</li>
          <li>In Chicago, will the permit-fee waiver be filed, and what happens if it is denied?</li>
          <li>What is the payment schedule, and is any deposit refundable if permits are delayed?</li>
          <li>If financing is offered, who is the lender, and what is the total repayment amount?</li>
          <li>What warranty covers the pipe, the foundation opening, and the restored pavement?</li>
        </ol>
        <p>
          Illinois rules: <a href={LINKS.idph}>IDPH lead service lines</a>. Chicago program steps:{" "}
          <a href={LINKS.hip}>Homeowner-Initiated Program</a>.
        </p>
        <div className="cta-row">
          <Link className="button" href="/get-quotes">
            Request quotes
          </Link>
          <Link className="button button-secondary" href="/chicago-programs">
            Chicago programs
          </Link>
        </div>
        <Faq items={faqs} />
      </div>
    </>
  );
}
