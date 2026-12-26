"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="wrap prose section">
      <p className="eyebrow">Something went wrong</p>
      <h1>We could not load that page</h1>
      <p>
        An unexpected error interrupted this page. You can try again or return to the homepage.
      </p>
      <div className="cta-row">
        <button type="button" className="button" onClick={() => reset()}>
          Try again
        </button>
        <Link href="/" className="button button-secondary">
          Back to home
        </Link>
      </div>
    </div>
  );
}
