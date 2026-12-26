"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  CITIES,
  INTERESTS,
  PIPE_STATUSES,
  parseQuote,
  type QuoteErrors,
} from "@/lib/quotes";

const initial = {
  city: "Chicago",
  zip: "",
  pipeStatus: "Unsure",
  interest: "Self-Pay with Permit Waiver",
  name: "",
  email: "",
  phone: "",
  notes: "",
  consent: false,
  website: "",
};

const FIELD_ORDER: (keyof QuoteErrors)[] = [
  "city",
  "zip",
  "pipeStatus",
  "interest",
  "name",
  "email",
  "phone",
  "notes",
  "consent",
];

export function QuoteForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [reference, setReference] = useState("");
  const [message, setMessage] = useState("");
  const startedAtRef = useRef<number>(0);
  const confirmHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "done") {
      confirmHeadingRef.current?.focus();
    }
  }, [status]);

  function update<K extends keyof typeof initial>(name: K, value: (typeof initial)[K]) {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  }

  function focusFirstError(fieldErrors: QuoteErrors) {
    for (const field of FIELD_ORDER) {
      if (fieldErrors[field]) {
        const el = document.getElementById(`quote-${field}`);
        el?.focus();
        break;
      }
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const clientCheck = parseQuote({ ...values, startedAt: startedAtRef.current });
    if (!clientCheck.data) {
      setErrors(clientCheck.errors);
      setStatus("error");
      setMessage("Check the highlighted fields and try again.");
      focusFirstError(clientCheck.errors);
      return;
    }

    setStatus("sending");
    setErrors({});
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, startedAt: startedAtRef.current }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        id?: string;
        errors?: QuoteErrors;
        error?: string;
      };
      if (!response.ok) {
        const serverErrors = payload.errors ?? {};
        setErrors(serverErrors);
        setStatus("error");
        setMessage(payload.error ?? "Check the highlighted fields and try again.");
        focusFirstError(serverErrors);
        return;
      }
      if (typeof window !== "undefined") {
        const w = window as Window & {
          gtag?: (command: string, eventName: string, params?: Record<string, string>) => void;
        };
        w.gtag?.("event", "generate_lead", {
          event_category: "quote_request",
          service_area: values.city,
        });
      }
      setReference(payload.id ?? "");
      setStatus("done");
      setValues(initial);
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setMessage("The request could not be sent. Try again in a moment.");
    }
  }

  if (status === "done") {
    return (
      <div className="confirm" role="status">
        <h2 ref={confirmHeadingRef} tabIndex={-1}>
          Request received
        </h2>
        <p>
          Chicago Lead Pipe Guide has recorded your project details. We review requests and match
          homeowners with independent licensed Illinois plumbers as contractor coverage expands in
          your area. Response times vary, and submitting a request does not guarantee a quote.
        </p>
        {reference ? (
          <p>
            Reference: <strong>{reference}</strong>
          </p>
        ) : null}
        <button type="button" className="button" onClick={() => setStatus("idle")}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={onSubmit} noValidate>
      <p className="disclosure">
        Chicago Lead Pipe Guide is an independent homeowner guide—not a city agency and not a
        plumbing contractor. We store your request privately so we can match you with independent
        licensed Illinois plumbers serving your area as coverage expands. Your details are never
        published on this site.
      </p>
      <div className="form-grid">
        <label htmlFor="quote-city">
          City
          <select
            id="quote-city"
            name="city"
            value={values.city}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? "error-city" : undefined}
            onChange={(event) => update("city", event.target.value)}
          >
            {CITIES.map((city) => (
              <option key={city}>{city}</option>
            ))}
          </select>
          {errors.city ? (
            <span id="error-city" className="field-error">
              {errors.city}
            </span>
          ) : null}
        </label>
        <label htmlFor="quote-zip">
          ZIP code
          <input
            id="quote-zip"
            name="zip"
            inputMode="numeric"
            autoComplete="postal-code"
            value={values.zip}
            aria-invalid={Boolean(errors.zip)}
            aria-describedby={errors.zip ? "error-zip" : undefined}
            onChange={(event) => update("zip", event.target.value)}
            maxLength={5}
            placeholder="60601"
          />
          {errors.zip ? (
            <span id="error-zip" className="field-error">
              {errors.zip}
            </span>
          ) : null}
        </label>
        <label htmlFor="quote-pipeStatus">
          Pipe status
          <select
            id="quote-pipeStatus"
            name="pipeStatus"
            value={values.pipeStatus}
            aria-invalid={Boolean(errors.pipeStatus)}
            aria-describedby={errors.pipeStatus ? "error-pipeStatus" : undefined}
            onChange={(event) => update("pipeStatus", event.target.value)}
          >
            {PIPE_STATUSES.map((statusOption) => (
              <option key={statusOption}>{statusOption}</option>
            ))}
          </select>
          {errors.pipeStatus ? (
            <span id="error-pipeStatus" className="field-error">
              {errors.pipeStatus}
            </span>
          ) : null}
        </label>
        <label htmlFor="quote-interest">
          Interest
          <select
            id="quote-interest"
            name="interest"
            value={values.interest}
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={errors.interest ? "error-interest" : undefined}
            onChange={(event) => update("interest", event.target.value)}
          >
            {INTERESTS.map((interest) => (
              <option key={interest}>{interest}</option>
            ))}
          </select>
          {errors.interest ? (
            <span id="error-interest" className="field-error">
              {errors.interest}
            </span>
          ) : null}
        </label>
        <label htmlFor="quote-name">
          Name
          <input
            id="quote-name"
            name="name"
            autoComplete="name"
            value={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          {errors.name ? (
            <span id="error-name" className="field-error">
              {errors.name}
            </span>
          ) : null}
        </label>
        <label htmlFor="quote-email">
          Email
          <input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            onChange={(event) => update("email", event.target.value)}
          />
          {errors.email ? (
            <span id="error-email" className="field-error">
              {errors.email}
            </span>
          ) : null}
        </label>
        <label htmlFor="quote-phone" className="full">
          Phone
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(312) 555-0199"
            value={values.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
            onChange={(event) => update("phone", event.target.value)}
          />
          {errors.phone ? (
            <span id="error-phone" className="field-error">
              {errors.phone}
            </span>
          ) : null}
        </label>
        <label htmlFor="quote-notes" className="full">
          Notes
          <textarea
            id="quote-notes"
            name="notes"
            rows={4}
            value={values.notes}
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={errors.notes ? "error-notes" : undefined}
            onChange={(event) => update("notes", event.target.value)}
            maxLength={2000}
          />
          {errors.notes ? (
            <span id="error-notes" className="field-error">
              {errors.notes}
            </span>
          ) : null}
        </label>
      </div>
      <div className="consent-row">
        <input
          id="quote-consent"
          name="consent"
          type="checkbox"
          checked={values.consent}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "error-consent" : undefined}
          onChange={(event) => update("consent", event.target.checked)}
        />
        <label htmlFor="quote-consent">
          I agree to the <Link href="/terms">Terms of Service</Link> and{" "}
          <Link href="/privacy">Privacy Policy</Link>. Submitting authorizes Chicago Lead Pipe Guide
          and independent Illinois plumbing contractors to follow up by phone, text/SMS, or email
          about this quote request. Consent is not required to buy anything, and I can opt out at
          any time.
          {errors.consent ? (
            <span id="error-consent" className="field-error" style={{ display: "block" }}>
              {errors.consent}
            </span>
          ) : null}
        </label>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="quote-website">
          Website
          <input
            id="quote-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </label>
      </div>
      {message ? (
        <p className="form-error" role="alert">
          {message}
        </p>
      ) : null}
      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit quote request"}
      </button>
    </form>
  );
}
