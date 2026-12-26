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
        If you submit the quote request form, Chicago Lead Pipe Guide stores the city, ZIP code,
        pipe status, project interest, name, email address, phone number, consent confirmation, and
        any notes you enter, along with a one-way hashed network identifier used strictly for spam
        and abuse prevention.
      </p>

      <h2>Who receives your information</h2>
      <p>
        Your submission is reviewed by Chicago Lead Pipe Guide and, with your consent on the form,
        may be shared with independent Illinois-licensed plumbing contractors who serve your city or
        ZIP code so they can contact you about a quote. We do not publish homeowner contact details
        on this website, and we do not sell or broker your details to unrelated data brokers or
        marketing lists.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Quote requests are retained for up to 12 months to support contractor matching and follow-up,
        or until you ask us to delete your record, whichever comes first.
      </p>

      <h2>How to request deletion or updates</h2>
      <p>
        To request deletion or correction of a submitted quote request, email{" "}
        <a href="mailto:privacy@chicagoleadpipeguide.com">privacy@chicagoleadpipeguide.com</a> with
        the email address or phone number used on your submission (and your reference ID, if you
        saved it). We honor verified deletion requests promptly.
      </p>

      <h2>Sensitive information &amp; official city programs</h2>
      <p>
        Do not include account passwords, Social Security numbers, or payment card numbers in the
        notes field. Chicago Lead Pipe Guide is an independent homeowner guide—not the City of
        Chicago, the City of Aurora, or a plumbing contractor. Official city program applications
        must be filed directly on the municipal sites linked from our{" "}
        <Link href="/chicago-programs">Chicago programs</Link> and{" "}
        <Link href="/aurora">Aurora</Link> pages.
      </p>
    </div>
  );
}
