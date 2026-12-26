import type { Metadata } from "next";
import Link from "next/link";
import { Estimator } from "@/components/Estimator";
import { Faq } from "@/components/Faq";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import { LINKS, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Chicago Lead Pipe Guide — Independent Guide for Chicago & Aurora Homeowners",
  },
  description:
    "What Chicago and Aurora homeowners pay to replace a lead water service line, why free city programs can take years, and how to check your pipe and request licensed plumber quotes.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Chicago Lead Pipe Guide — Independent Guide for Chicago & Aurora Homeowners",
    description:
      "Independent answers on out-of-pocket lead service line costs, city programs, and the Chicago permit-fee waiver.",
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Chicago Lead Pipe Guide — Independent guide for Chicago & Aurora homeowners",
      },
    ],
  },
};

const faqs = [
  {
    question: "How much does it cost to replace a lead service line in Chicago?",
    answer:
      "Homeowners who hire the work themselves commonly see Chicago quotes around $20,000 to $30,000 or more. Lead-Safe Chicago describes a free Equity replacement as a $16,000 to $30,000 value. The city does not publish one homeowner price.",
  },
  {
    question: "Is this an official City of Chicago or City of Aurora website?",
    answer:
      "No. Chicago Lead Pipe Guide is an independent homeowner information and plumber-matching guide for Chicago and Aurora. Official program rules are on the city sites linked from each page.",
  },
  {
    question: "Can Chicago waive permit fees if I pay for the replacement?",
    answer:
      "The Homeowner-Initiated Program can waive city permit fees for a standalone residential lead service line replacement. The current Lead-Safe Chicago replacement page says the waiver is up to $5,000. The contractor has to file the waiver.",
  },
  {
    question: "Does Aurora replace lead service lines for free?",
    answer:
      "Aurora says city-initiated replacement is eventually done at no cost, and that timing cannot be guaranteed. Mandated replacement is set to start by January 2027 at about 3 percent per year through 2060. A homeowner who replaces the private portion first is typically quoted $4,000 to $6,000 by the city, after which the city replaces the street side.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_URL,
            description: `${SITE_NAME} — ${SITE_TAGLINE}. Independent homeowner guide to lead water service line replacement in Chicago and Aurora, Illinois.`,
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            logo: `${SITE_URL}/og.jpg`,
            description:
              "Independent homeowner guide to lead water service line replacement in Chicago, Aurora, and Illinois municipalities. Not an official government or municipal agency.",
          },
          faqJsonLd(faqs),
        ]}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Chicago and Aurora, Illinois</p>
            <h1>What homeowners actually pay to replace a lead water line</h1>
            <p className="lede">
              In Chicago, a self-paid full replacement commonly runs about $20,000 to $30,000 or
              more. Free city programs exist, and they are limited by funding, inspections, and a
              citywide replacement schedule measured in decades. This guide is independent. It is
              not a city website.
            </p>
            <div className="cta-row">
              <Link className="button" href="/get-quotes">
                Request a licensed plumber quote
              </Link>
              <Link className="button button-secondary" href="/check-your-pipe">
                Check whether your pipe is lead
              </Link>
            </div>
            <div className="stat-row">
              <div className="stat">
                <b>$20,000–$30,000+</b>
                <span>Typical reported Chicago self-pay range</span>
              </div>
              <div className="stat">
                <b>Up to $5,000</b>
                <span>Chicago permit-fee waiver on the current program page</span>
              </div>
              <div className="stat">
                <b>3% a year</b>
                <span>Aurora’s mandated pace starting by January 2027</span>
              </div>
            </div>
          </div>
          <aside className="answer-card">
            <h2>Start with the official lookup</h2>
            <p>
              Chicago’s inventory is at{" "}
              <a href={LINKS.chicagoInventory}>sli.chicagowaterquality.org</a>. Aurora’s map is on
              the <a href={LINKS.auroraHub}>city lead service line hub</a>. A city record is a
              starting point. Confirm the pipe in the basement if you can reach it.
            </p>
            <p>
              Illinois treats service lines as plumbing. Replacement work should be done by people
              authorized under the Illinois Plumbing License Law.
            </p>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Estimator />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Answers homeowners search for</h2>
          <div className="card-grid">
            <article className="panel">
              <h3>Chicago cost guide</h3>
              <p>
                What drives a $20,000 to $30,000+ quote: private side versus full replacement,
                distance to the main, street and parkway restoration, basement access, and the
                meter.
              </p>
              <Link href="/chicago-cost">Read the cost guide</Link>
            </article>
            <article className="panel">
              <h3>Do I have a lead pipe?</h3>
              <p>
                Magnet and scratch checks for lead, copper, and galvanized steel, plus what a city
                lead-notice letter does and does not mean.
              </p>
              <Link href="/check-your-pipe">Check your pipe</Link>
            </article>
            <article className="panel">
              <h3>Chicago programs and the waiver</h3>
              <p>
                Equity, Homeowner-Initiated, Breaks and Leaks, and block replacement, plus seven
                questions to ask before a plumber can cost you the permit-fee waiver.
              </p>
              <Link href="/chicago-programs">Compare programs</Link>
            </article>
            <article className="panel">
              <h3>Aurora lead pipe guide</h3>
              <p>
                Inventory figures, city-side and private-side rules, and what to do if you receive
                a 2026 or 2027 lead notice.
              </p>
              <Link href="/aurora">Open the Aurora guide</Link>
            </article>
            <article className="panel">
              <h3>Timeline and financing</h3>
              <p>
                What replacement day involves, and the financing questions to settle before you
                sign a contract.
              </p>
              <Link href="/timeline-financing">See the timeline</Link>
            </article>
            <article className="panel">
              <h3>Licensed plumber quotes</h3>
              <p>
                Send a request for Chicago, Aurora, or a nearby suburb. We review homeowner
                requests and match them with licensed Illinois plumbers as coverage expands.
              </p>
              <Link href="/get-quotes">Request quotes</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Illinois suburb guides</h2>
          <div className="card-grid">
            <article className="panel">
              <h3>Evanston lead pipe guide</h3>
              <p>
                The Homeowner-Initiated program, the limited $2,500 private-side reimbursement
                pilot, and free replacements on designated city project blocks.
              </p>
              <Link href="/evanston">Open the Evanston guide</Link>
            </article>
            <article className="panel">
              <h3>Oak Park lead pipe guide</h3>
              <p>
                The Village Lead Abatement Program, the paused low-income grant, the 2026 pilot
                loan, and permits for private-side replacement.
              </p>
              <Link href="/oak-park">Open the Oak Park guide</Link>
            </article>
            <article className="panel">
              <h3>Aurora lead pipe guide</h3>
              <p>
                Inventory figures, city-side and private-side rules, and what to do if you receive
                a lead notice.
              </p>
              <Link href="/aurora">Open the Aurora guide</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap prose">
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
