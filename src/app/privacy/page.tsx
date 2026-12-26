import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Chicago Lead Pipe Guide collects, stores, shares, and deletes homeowner quote requests.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="wrap prose section">
      <p className="eyebrow">Privacy</p>
      <h1>Quote requests and privacy</h1>

      <h2>What we collect</h2>
      <p>
        If you submit the quote request form, Chicago Lead Pipe Guide stores the name, email
        address, phone number, city, ZIP code, pipe status, project interest, any optional notes
        you enter, and whether you gave consent. The time the request was received is stored with
        it and serves as the record of when consent was given. We also store a one-way hash of the
        network address used for the submission, strictly for anti-spam and rate limiting. The raw
        IP address is not stored.
      </p>

      <h2>How it is stored</h2>
      <p>
        Quote requests are stored in a server-side database. Data is encrypted in transit, and the
        database encrypts stored data at rest. Row-level security is enabled, and public database
        roles cannot read homeowner submissions. This public website does not display quote
        requests.
      </p>

      <h2>Who receives your information</h2>
      <p>
        Your submission is reviewed by Chicago Lead Pipe Guide and, with your consent on the form,
        may be shared with independent licensed Illinois plumbing contractors solely so they can
        respond to your quote request. We do not sell personal data except as needed to fulfill the
        quote connection you requested, and we do not sell or broker your details to unrelated data
        brokers or marketing lists.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Quote requests are retained for up to 12 months to support contractor matching and
        follow-up, or until you ask us to delete your record, whichever comes first.
      </p>

      <h2>Deletion and opt-out</h2>
      <p>
        To request deletion or correction of a submitted quote request, or to opt out of further
        contact, email{" "}
        <a href="mailto:privacy@chicagoleadpipeguide.com">privacy@chicagoleadpipeguide.com</a> with
        the email address or phone number used on your submission (and your reference ID, if you
        saved it). We honor verified deletion and opt-out requests promptly.
      </p>

      <h2>Adults only</h2>
      <p>
        The quote form is intended for adults 18 and older. We do not knowingly collect personal
        information from children.
      </p>

      <h2>Sensitive information and official city programs</h2>
      <p>
        Do not include account passwords, Social Security numbers, or payment card numbers in the
        notes field. Chicago Lead Pipe Guide is an independent homeowner guide, not the City of
        Chicago, the City of Aurora, or a plumbing contractor. Official city program applications
        must be filed directly on the municipal sites linked from our{" "}
        <Link href="/chicago-programs">Chicago programs</Link> and{" "}
        <Link href="/aurora">Aurora</Link> pages.
      </p>

      <h2>Terms of Service</h2>
      <p>
        Use of this site is also covered by the <Link href="/terms">Terms of Service</Link>.
      </p>
    </div>
  );
}
