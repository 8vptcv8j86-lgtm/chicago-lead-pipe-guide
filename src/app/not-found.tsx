import Link from "next/link";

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
