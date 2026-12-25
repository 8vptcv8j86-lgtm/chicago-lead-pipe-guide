import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Do I have a lead service line?",
  description:
    "How Chicago and Aurora homeowners can check a basement service line with a magnet and scratch test, use official city lookups, and respond to a lead notice letter.",
  alternates: { canonical: "/check-your-pipe" },
};

const faqs = [
  {
    question: "Does a magnet sticking to the pipe mean it is lead?",
    answer:
      "No. A magnet sticks to galvanized steel. Lead and copper are not magnetic. If the magnet does not stick, use the scratch test to tell lead from copper.",
  },
  {
    question: "What does a city lead notice letter mean?",
    answer:
      "In Aurora, the city says the annual letter tells a household that the city believes the property is served by a lead line, or an unknown line treated as lead. The letter is not, by itself, a finding that tap water exceeds a health standard. Chicago homeowners should look up the address on the city inventory and request a free water test if they are concerned.",
  },
];

export default function CheckPipePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <header className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Pipe check</p>
          <h1>Do I have a lead service line?</h1>
          <p className="lede">
            Start with the city inventory, then check the pipe where it enters the house if you can
            reach it. A home test is a screen, not a laboratory result. The only way to know
            whether tap water contains lead is to have the water tested.
          </p>
        </div>
      </header>
      <div className="wrap prose section">
        <h2>Official address lookups</h2>
        <ul>
          <li>
            Chicago Service Line Inventory Lookup:{" "}
            <a href={LINKS.chicagoInventory}>https://sli.chicagowaterquality.org/</a>. Search by
            water account number or address. Do not add a unit number. The lookup reports the
            private portion, from the b-box to the building, and the public portion, from the
            b-box to the main.
          </li>
          <li>
            Aurora Lead Service Line Hub and map:{" "}
            <a href={LINKS.auroraHub}>https://lead-service-cityofaurora.hub.arcgis.com/</a>. The
            city also points residents to{" "}
            <a href={LINKS.auroraNotice}>yourvoice.aurora.il.us/leadnotice</a> to check whether a
            line is lead, unknown, or galvanized.
          </li>
        </ul>
        <p>
          Chicago’s inventory page says houses, two-flats, and small buildings built before 1986
          have a high likelihood of a lead service line. Lead-Safe Chicago says the same for houses
          and two-flats built before 1986, unless the line was replaced.
        </p>

        <h2>Basement check: magnet, then a gentle scratch</h2>
        <p>
          Lead-Safe Chicago’s water page says to find the pipe that goes into the water meter or
          shut-off valve from the street. Hold a magnet to the pipe. If it does not stick, the pipe
          could be lead. A key scratch on lead shows a silver mark. EPA’s Protect Your Tap guide
          uses the same coin-or-key and magnet check.
        </p>
        <ol className="steps">
          <li>
            Find the service line where it enters the basement or utility area, before the interior
            plumbing branches. If the pipe is painted or wrapped, expose a small area of metal. Do
            not cut the pipe.
          </li>
          <li>
            Hold a strong magnet to the bare metal. If the magnet sticks, the pipe is iron or
            galvanized steel, not lead and not copper.
          </li>
          <li>
            If the magnet does not stick, gently scratch a small spot with a key or coin. Do not
            gouge the pipe.
          </li>
          <li>Compare the scratch with the three materials below, then photograph the pipe and the meter.</li>
        </ol>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Material</th>
                <th>Magnet</th>
                <th>Gentle scratch</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Lead</td>
                <td>Does not stick</td>
                <td>Soft metal. The scratch is shiny silver-gray. Lead-Safe Chicago describes a silver scratch mark.</td>
              </tr>
              <tr>
                <td>Copper</td>
                <td>Does not stick</td>
                <td>The scratch is copper or orange, like a penny.</td>
              </tr>
              <tr>
                <td>Galvanized steel</td>
                <td>Sticks</td>
                <td>The surface stays dull gray. Galvanized pipe downstream of lead can still hold lead particles.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="callout">
          If the result is unclear, stop and ask a licensed plumber or the water utility. Do not
          rely on paint color alone. Chicago homeowners can upload findings through the city
          inventory tools. Aurora homeowners can use the city’s residential survey.
        </p>

        <h2>What a city lead-notice letter means</h2>
        <p>
          Aurora’s drinking-water page says the city notifies affected households after it submits
          its service line inventory. The letters do not indicate a change in how the water system
          is operated. They tell the household that the city believes the property is served, or
          was served, by a lead line, and they explain ways to reduce risk. An unknown line is
          treated as lead-containing until the material is identified. A galvanized line can hold
          lead particles that attached when lead was upstream.
        </p>
        <p>
          Chicago’s inventory uses categories including Lead, Not Lead, Galvanized Requiring
          Replacement, and Suspected Lead. Suspected Lead means the city does not have a confirmed
          record and suspects the line is lead.
        </p>

        <h2>Immediate safety steps</h2>
        <ul>
          <li>
            Use only cold water for drinking, cooking, and baby formula. Lead-Safe Chicago says hot
            water can dissolve lead more quickly, and boiling water does not remove lead.
          </li>
          <li>
            If water has sat for 6 hours or more, Chicago’s guidance is to run the cold tap for at
            least 5 minutes before cooking or drinking. Showering, laundry, dishes, and watering
            the lawn count toward flushing. Lead is not absorbed through the skin.
          </li>
          <li>
            Aurora’s guidance is to flush a fixture after water has sat for 6 hours or more, and to
            use an NSF 53 filter rated for lead removal.
          </li>
          <li>
            After replacement work, Lead-Safe Chicago recommends filters certified to NSF/ANSI 53
            for lead removal for the first three months.
          </li>
          <li>
            Clean faucet aerators at least once a month. Chicago residents can request a free water
            test through 311 or chicagowaterquality.org.
          </li>
        </ul>
        <div className="cta-row">
          <Link className="button" href="/chicago-programs">
            Chicago program options
          </Link>
          <Link className="button button-secondary" href="/get-quotes">
            Request a plumber quote
          </Link>
        </div>
        <Faq items={faqs} />
      </div>
    </>
  );
}
