import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import { Faq } from "@/components/Faq";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Request lead pipe replacement quotes",
  description:
    "Submit your Chicago, Aurora, or nearby suburb lead service line details. We review requests and match homeowners with independent licensed Illinois plumbers as contractor coverage expands.",
  alternates: { canonical: "/get-quotes" },
};

const faqs = [
  {
    question: "Does this form hire a plumber for me?",
    answer:
      "No. Submitting this form records your project details with Chicago Lead Pipe Guide so we can match you with independent licensed Illinois plumbers as coverage expands in your area. You always choose whether to hire anyone, and you should confirm licensing and the written scope yourself.",
  },
  {
    question: "Will my phone number appear on this website?",
    answer:
      "No. Quote requests are stored privately for contractor matching only. This public site never lists homeowner names, emails, or phone numbers.",
  },
];

export default function GetQuotesPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <header className="page-hero">
        <div className="wrap prose">
          <p className="eyebrow">Licensed plumber quotes</p>
          <h1>Request lead service line replacement quotes</h1>
          <p className="lede">
            Share your city, pipe status, and whether you are looking at a free city program, a
            self-paid replacement, or a leak. We review requests and match homeowners with
            independent licensed Illinois plumbers as contractor coverage expands. A licensed
            plumber still has to inspect the house before a real price is reliable.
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
