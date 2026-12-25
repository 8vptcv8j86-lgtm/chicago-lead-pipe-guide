import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Chicago Lead Pipe Guide stores quote requests and what it does not publish.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="wrap prose section">
      <p className="eyebrow">Privacy</p>
      <h1>Quote requests and privacy</h1>
      <p>
        If you submit the quote form, this site stores the city, ZIP code, pipe status, interest,
        name, email, phone number, and any notes you enter. The request is kept so it can be
        shared with independent licensed Illinois plumbers.
      </p>
      <p>
        The public website does not display those submissions. This site does not sell a public
        list of homeowner contacts. Do not include account passwords, Social Security numbers, or
        payment card numbers in the notes field.
      </p>
      <p>
        This guide is independent. It is not the City of Chicago, the City of Aurora, or a
        plumbing company. Official program applications should be filed on the city sites linked
        from the program pages.
      </p>
    </div>
  );
}
