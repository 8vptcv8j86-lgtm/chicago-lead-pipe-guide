import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="wrap prose section">
      <h1>Page not found</h1>
      <p>That address is not a page on this guide.</p>
      <Link className="button" href="/">
        Back to the answer hub
      </Link>
    </div>
  );
}
