import Link from "next/link";
import { LINKS, NAV, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand">{SITE_NAME}</p>
          <p>{SITE_TAGLINE}</p>
          <p>
            An independent homeowner information and plumber-matching guide for Chicago and Aurora,
            Illinois. This is not a City of Chicago or City of Aurora website, and it is not a
            plumbing company.
          </p>
        </div>
        <div>
          <p className="footer-label">Guides</p>
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/sources">Sources</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy</Link>
            </li>
            <li>
              <Link href="/terms">Terms of Service</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-label">Official tools</p>
          <ul>
            <li>
              <a href={LINKS.chicagoInventory}>Chicago service line lookup</a>
            </li>
            <li>
              <a href={LINKS.auroraHub}>Aurora lead service line hub</a>
            </li>
            <li>
              <a href={LINKS.leadSafeReplacement}>Lead-Safe Chicago</a>
            </li>
            <li>
              <a href={LINKS.idph}>Illinois lead service line rules</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-note">
        <p>
          Program rules, income limits, and inventories change. Confirm current details on the
          official city pages before you apply or sign a contract. Figures on this site are cited
          to public sources and dated where the source gives a date.
        </p>
      </div>
    </footer>
  );
}
