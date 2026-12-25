import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import { Faq } from "@/components/Faq";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Get quotes from licensed Illinois plumbers",
  description:
    "Request lead service line replacement quotes for Chicago, Aurora, or a nearby suburb. Submitting connects homeowners with independent licensed Illinois plumbers.",
  alternates: { canonical: "/get-quotes" },
};

const faqs = [
  {
    question: "Does this form hire a plumber for me?",
    answer:
      "No. The form saves your request so it can be shared with independent licensed Illinois plumbers. You still choose whether to hire anyone, and you should confirm licensing and the written scope yourself.",
  },
  {
    question: "Will my phone number appear on this website?",
    answer:
      "No. Quote requests are stored for matching. This public site does not list names, emails, or phone numbers.",
  },
];

export default function GetQuotesPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <header className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Licensed plumber quotes</p>
          <h1>Request quotes from licensed Illinois plumbers</h1>
          <p className="lede">
            Tell us the city, the pipe status, and whether you are looking at a free program, a
            self-paid replacement, or a leak. A licensed plumber still has to inspect the house
            before a real price is reliable.
          </p>
        </div>
      </header>
      <div className="wrap section">
        <QuoteForm />
        <div className="prose" style={{ marginTop: "2rem" }}>
          <Faq items={faqs} />
        </div>
      </div>
    </>
  );
}
