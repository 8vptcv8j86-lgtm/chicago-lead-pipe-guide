import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Chicago Lead Pipe Guide, an independent informational guide and homeowner-to-contractor connection service.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="wrap prose section">
      <p className="eyebrow">Terms of Service</p>
      <h1>Terms of Service</h1>
      <p>
        These Terms of Service govern your use of Chicago Lead Pipe Guide. By using this website or
        submitting the quote request form, you agree to these terms and to the{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>Independent informational and lead-connection service</h2>
      <p>
        Chicago Lead Pipe Guide is an independent informational guide and a homeowner-to-contractor
        connection service. It is not a licensed plumber, contractor, engineer, legal advisor, or
        financial advisor, and it is not a government agency. It is not affiliated with or endorsed
        by the City of Chicago, the City of Aurora, the Illinois Environmental Protection Agency
        (IEPA), or the U.S. Environmental Protection Agency (U.S. EPA).
      </p>

      <h2>Water and health safety</h2>
      <p>
        Informational content and cost estimates on this site are for general guidance only. They
        are not medical, environmental, or engineering advice. If you are concerned about lead in
        drinking water, consult official Chicago or Aurora water testing programs, a certified
        laboratory, an NSF/ANSI 53 filter certified to reduce lead, or public health officials.
      </p>

      <h2>Contractors and quotes</h2>
      <p>
        Chicago Lead Pipe Guide does not guarantee contractor availability, response time, licensing
        status, workmanship, pricing, timelines, or eligibility for any municipal grant or loan.
        Before work begins, you are responsible for independently verifying any contractor&apos;s
        Illinois plumbing license, municipal registration, insurance, bonding, permits, and written
        contract.
      </p>

      <h2>Contact and consent</h2>
      <p>
        Submitting the quote form authorizes Chicago Lead Pipe Guide and matched independent
        Illinois plumbing contractors to contact you by phone, text/SMS, or email about the estimate
        you requested. Consent is not a condition of purchase. Message and data rates may apply.
        You may opt out of further contact at any time.
      </p>

      <h2>Acceptable use</h2>
      <p>
        You may not scrape this site, send automated spam, submit false quote requests, or attempt
        unauthorized access to the site, its forms, or its stored data.
      </p>

      <h2>Disclaimer</h2>
      <p>
        This website and its content are provided &quot;as is&quot; and &quot;as available,&quot;
        without warranties of any kind, express or implied, including warranties of accuracy,
        merchantability, fitness for a particular purpose, or non-infringement, to the fullest
        extent permitted by law.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, Chicago Lead Pipe Guide is not liable for any
        indirect, incidental, special, consequential, or punitive damages, or for any loss arising
        from your use of the site, reliance on its content, or dealings with any contractor,
        including workmanship, pricing, delays, or eligibility decisions made by a city or
        contractor.
      </p>

      <h2>Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless Chicago Lead Pipe Guide from claims, losses, and
        expenses arising out of your misuse of the site, a false submission, or your violation of
        these terms.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of Illinois, without regard to conflict
        of law rules.
      </p>

      <h2>Updates</h2>
      <p>
        These terms may be updated from time to time. The version posted on this page is the
        current version. Continued use of the site after an update means you accept the updated
        terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms, or a request to stop contact or delete a quote request, can be
        sent to{" "}
        <a href="mailto:privacy@chicagoleadpipeguide.com">privacy@chicagoleadpipeguide.com</a>.
      </p>
      <p>
        This page is standard site terms copy. It is not a substitute for review by an attorney if
        the service later expands nationally.
      </p>
    </div>
  );
}
