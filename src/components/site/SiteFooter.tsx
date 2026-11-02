import { Link } from "@tanstack/react-router";
import { Logo, navItems } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Stay Compliant. Stay Informed. Stay Ahead.
          </p>
        </div>
        <div id="about">
          <h4 className="text-sm font-semibold">About</h4>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            CamelAML is an education and intelligence platform for anti-money laundering and KYC professionals,
            from first-year analysts to MLROs.
          </p>
          <Link to="/about" className="mt-3 inline-block text-sm font-medium text-brand">
            Our mission →
          </Link>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Explore</h4>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted-foreground md:grid-cols-1">
            {navItems.slice(1).map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-foreground">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div id="contact">
          <h4 className="text-sm font-semibold">Contact</h4>
          <p className="mt-3 text-sm text-muted-foreground">hello@camelaml.example</p>
          <p className="mt-1 text-xs text-muted-foreground">Placeholder address — not yet active.</p>
        </div>
      </div>
      <div className="border-t border-border">
        <div id="disclaimer" className="container-page py-6 text-xs leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Disclaimer.</strong> Content on CamelAML is provided for educational
          purposes only and does not constitute legal, regulatory or financial advice. All articles, updates,
          case studies and assessments currently shown are demonstration content and are not sourced from live
          feeds. CamelAML is not affiliated with FATF, ACAMS or any regulator. © {new Date().getFullYear()} CamelAML.
        </div>
      </div>
    </footer>
  );
}
