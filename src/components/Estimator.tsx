"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type City = "chicago" | "aurora";
type Income = "below" | "above" | "unsure";
type Situation = "leak" | "selfpay" | "planning";

type Result = {
  title: string;
  cost: string;
  path: string;
  next: string;
  href: string;
  hrefLabel: string;
};

function estimate(city: City, income: Income, situation: Situation): Result {
  if (city === "aurora") {
    if (situation === "leak") {
      return {
        title: "Aurora: ask the city about a disturbance or leak first",
        cost: "City pages say Aurora replaces lead lines at no cost to the customer when a disturbance occurs, or when a test shows lead above the action level. Confirm your case with the city before you hire a plumber.",
        path: "Start with Aurora Public Works Engineering at 630-256-3200 or waterlines@aurora.il.us, and check the address on the city’s lead service line hub.",
        next: "If the city will not replace the line on your timeline, a homeowner may still choose to replace the private portion and have the city finish the street side.",
        href: "/aurora",
        hrefLabel: "Read the Aurora guide",
      };
    }
    if (situation === "selfpay") {
      return {
        title: "Aurora: private-side replacement, then the city finishes the street side",
        cost: "The City of Aurora says it typically costs a homeowner $4,000–$6,000 to replace the portion on private property. After that work, the city says it will replace the section from the shut-off valve to the water main within 30 days at its own expense, weather permitting.",
        path: "This is a homeowner-paid private-side job, not Chicago’s permit-fee waiver. Aurora’s pages say the homeowner owns the service line to the water main, and the city still replaces the street side after a completed private-side replacement.",
        next: "Get a written quote from an Illinois-licensed plumber for the private portion only, and notify the city before work starts.",
        href: "/aurora",
        hrefLabel: "Read the Aurora guide",
      };
    }
    return {
      title: "Aurora: city replacement is planned, and the date is not guaranteed",
      cost: "Aurora says city-initiated full replacement is eventually done at no cost to the homeowner, and that the city cannot guarantee a line will be replaced in the next several years. Mandated replacement is set to start by January 2027 at about 3% of lead lines per year through 2060.",
      path: "Check the address on Aurora’s ArcGIS hub. If you received a lead notice, the letter is an inventory notice, not by itself a finding that your tap water exceeds a health standard.",
      next: "Until the line is replaced, use cold water for drinking and cooking, flush after water has sat, and use an NSF/ANSI 53 filter certified to reduce lead.",
      href: "/aurora",
      hrefLabel: "Read the Aurora guide",
    };
  }

  if (situation === "leak") {
    return {
      title: "Chicago: report a leak or break to 311 before you pay for a full replacement",
      cost: "Lead-Safe Chicago says that since January 1, 2023, a full lead service line replacement is free when a leak or break occurs on a lead service line. If the leak is on the private side, the homeowner hires a plumber to repair that leak. Interior plumbing leaks more than two feet from where the service enters the house are not covered.",
      path: "Call 311. The city inspects the line, identifies the material, and, if it is lead, schedules a full replacement of the public and private sides. Those two sides may be replaced on different days.",
      next: "Do not hire a full self-pay replacement until the city has inspected a reported leak or break.",
      href: "/chicago-programs",
      hrefLabel: "Compare Chicago programs",
    };
  }

  if (income === "below" || income === "unsure") {
    return {
      title:
        income === "below"
          ? "Chicago: check the Equity program before you pay"
          : "Chicago: check income eligibility before you assume you must self-pay",
      cost: "If you qualify and funding is available, the Equity Lead Service Line Replacement Program replaces the full line at no cost. Lead-Safe Chicago describes that work as a $16,000–$30,000 value. The current Equity page lists household income below 80% of area median income, $95,900 for a family of 4, and says the program is limited by available funding.",
      path: "You must own the home. Priority goes to households with children 18 and under, or with elevated lead in city testing. Applications are processed in the order received. City program materials say qualifying applicants can be placed on a waiting list when funding runs short.",
      next:
        income === "unsure"
          ? "If your income is above the limit, or you do not want to wait, the self-pay path is the Homeowner-Initiated Program. Reported Chicago self-pay quotes commonly fall around $20,000–$30,000 or more."
          : "Apply on Lead-Safe Chicago and request a free water test. While you wait, flush cold water and use a filter certified to reduce lead.",
      href: "/chicago-programs",
      hrefLabel: "See Chicago program details",
    };
  }

  return {
    title: "Chicago: self-pay through the Homeowner-Initiated Program",
    cost: "Homeowners who hire the work themselves commonly see Chicago quotes around $20,000–$30,000 or more. That range comes from local contractor reporting and homeowner accounts, not from a city price list. The city does not set the plumber’s price.",
    path: "If the job is a standalone residential lead service line replacement, the Homeowner-Initiated Program can waive city permit fees. The current Lead-Safe Chicago replacement page says the waiver is up to $5,000. The contractor has to notify the Department of Buildings and file the waiver documents. Some city pages still show an older waiver figure of up to $3,100, so confirm the current amount before you sign.",
    next: "Ask the plumber, in writing, whether the quote includes the waiver, the full line from the main into the house, restoration, and meter work.",
    href: "/chicago-programs#permit-waiver",
    hrefLabel: "Read the permit-fee waiver checklist",
  };
}

export function Estimator() {
  const [city, setCity] = useState<City>("chicago");
  const [income, setIncome] = useState<Income>("unsure");
  const [situation, setSituation] = useState<Situation>("planning");
  const result = useMemo(() => estimate(city, income, situation), [city, income, situation]);

  return (
    <section className="estimator" aria-labelledby="estimator-heading">
      <div className="estimator-intro">
        <p className="eyebrow">Quick eligibility and cost estimator</p>
        <h2 id="estimator-heading">Which path fits your house?</h2>
        <p>
          This tool points you to a program path and a sourced cost range. It is not an official
          eligibility decision, and it is not a quote.
        </p>
      </div>
      <form className="estimator-form" onSubmit={(event) => event.preventDefault()}>
        <fieldset>
          <legend>City</legend>
          <label>
            <input
              type="radio"
              name="city"
              checked={city === "chicago"}
              onChange={() => setCity("chicago")}
            />
            Chicago
          </label>
          <label>
            <input
              type="radio"
              name="city"
              checked={city === "aurora"}
              onChange={() => setCity("aurora")}
            />
            Aurora
          </label>
        </fieldset>
        {city === "chicago" ? (
          <fieldset>
            <legend>Household income path</legend>
            <label>
              <input
                type="radio"
                name="income"
                checked={income === "below"}
                onChange={() => setIncome("below")}
              />
              May be under Chicago’s 80% AMI limit
            </label>
            <label>
              <input
                type="radio"
                name="income"
                checked={income === "above"}
                onChange={() => setIncome("above")}
              />
              Above that limit, or not applying
            </label>
            <label>
              <input
                type="radio"
                name="income"
                checked={income === "unsure"}
                onChange={() => setIncome("unsure")}
              />
              Not sure
            </label>
          </fieldset>
        ) : (
          <fieldset>
            <legend>Income rules</legend>
            <p className="estimator-note">
              Aurora’s city replacement program is not income-based. Choose your situation below to
              see the Aurora path.
            </p>
          </fieldset>
        )}
        <fieldset>
          <legend>What is happening now?</legend>
          <label>
            <input
              type="radio"
              name="situation"
              checked={situation === "leak"}
              onChange={() => setSituation("leak")}
            />
            Leak or break on the service line
          </label>
          <label>
            <input
              type="radio"
              name="situation"
              checked={situation === "selfpay"}
              onChange={() => setSituation("selfpay")}
            />
            Ready to hire a plumber and pay
          </label>
          <label>
            <input
              type="radio"
              name="situation"
              checked={situation === "planning"}
              onChange={() => setSituation("planning")}
            />
            Planning, or waiting on a city notice
          </label>
        </fieldset>
      </form>
      <div className="estimator-result" aria-live="polite">
        <h3>{result.title}</h3>
        <p>
          <strong>Cost range. </strong>
          {result.cost}
        </p>
        <p>
          <strong>Program path. </strong>
          {result.path}
        </p>
        <p>
          <strong>Next step. </strong>
          {result.next}
        </p>
        <div className="cta-row">
          <Link className="button" href={result.href}>
            {result.hrefLabel}
          </Link>
          <Link className="button button-secondary" href="/get-quotes">
            Request a plumber quote
          </Link>
        </div>
      </div>
    </section>
  );
}
