"use client";

import { FormEvent, useState } from "react";
import { CITIES, INTERESTS, PIPE_STATUSES, type QuoteErrors } from "@/lib/quotes";

const initial = {
  city: "Chicago",
  zip: "",
  pipeStatus: "Unsure",
  interest: "Self-Pay with Permit Waiver",
  name: "",
  email: "",
  phone: "",
  notes: "",
  website: "",
};

export function QuoteForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [reference, setReference] = useState("");
  const [message, setMessage] = useState("");

  function update(name: keyof typeof initial, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    setErrors({});
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        id?: string;
        errors?: QuoteErrors;
        error?: string;
      };
      if (!response.ok) {
        setErrors(payload.errors ?? {});
        setStatus("error");
        setMessage(payload.error ?? "Check the highlighted fields and try again.");
        return;
      }
      setReference(payload.id ?? "");
      setStatus("done");
      setValues(initial);
    } catch {
      setStatus("error");
      setMessage("The request could not be sent. Try again in a moment.");
    }
  }

  if (status === "done") {
    return (
      <div className="confirm" role="status">
        <h2>Request received</h2>
        <p>
          Your request was saved. Independent licensed Illinois plumbers may contact you about this
          project. Response times vary, and a request does not guarantee a quote.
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
        Submitting this form connects you with independent licensed Illinois plumbers. This site is
        not a city agency and not a plumbing contractor. Your contact details are stored so the
        request can be matched. They are not published on this site.
      </p>
      <div className="form-grid">
        <label>
          City
          <select value={values.city} onChange={(event) => update("city", event.target.value)}>
            {CITIES.map((city) => (
              <option key={city}>{city}</option>
            ))}
          </select>
          {errors.city ? <span className="field-error">{errors.city}</span> : null}
        </label>
        <label>
          ZIP code
          <input
            inputMode="numeric"
            autoComplete="postal-code"
            value={values.zip}
            onChange={(event) => update("zip", event.target.value)}
            maxLength={5}
          />
          {errors.zip ? <span className="field-error">{errors.zip}</span> : null}
        </label>
        <label>
          Pipe status
          <select
            value={values.pipeStatus}
            onChange={(event) => update("pipeStatus", event.target.value)}
          >
            {PIPE_STATUSES.map((statusOption) => (
              <option key={statusOption}>{statusOption}</option>
            ))}
          </select>
          {errors.pipeStatus ? <span className="field-error">{errors.pipeStatus}</span> : null}
        </label>
        <label>
          Interest
          <select
            value={values.interest}
            onChange={(event) => update("interest", event.target.value)}
          >
            {INTERESTS.map((interest) => (
              <option key={interest}>{interest}</option>
            ))}
          </select>
          {errors.interest ? <span className="field-error">{errors.interest}</span> : null}
        </label>
        <label>
          Name
          <input
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
          />
          {errors.name ? <span className="field-error">{errors.name}</span> : null}
        </label>
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
          />
          {errors.email ? <span className="field-error">{errors.email}</span> : null}
        </label>
        <label className="full">
          Phone
          <input
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
          />
          {errors.phone ? <span className="field-error">{errors.phone}</span> : null}
        </label>
        <label className="full">
          Notes
          <textarea
            rows={4}
            value={values.notes}
            onChange={(event) => update("notes", event.target.value)}
            maxLength={2000}
          />
          {errors.notes ? <span className="field-error">{errors.notes}</span> : null}
        </label>
      </div>
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input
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
        {status === "sending" ? "Sending…" : "Request licensed plumber quotes"}
      </button>
    </form>
  );
}
