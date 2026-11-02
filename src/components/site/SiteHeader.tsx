import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import mark from "@/assets/camelaml-mark.png.asset.json";
import { SearchButton } from "./SearchDialog";
import { ThemeToggle } from "./theme";

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/news", label: "AML News" },
  { to: "/learning", label: "Learning" },
  { to: "/quizzes", label: "Quizzes" },
  { to: "/mock-tests", label: "Mock Tests" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/knowledge-centre", label: "Knowledge Centre" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="CamelAML home">
      <img src={mark.url} alt="" className="h-8 w-8 rounded-[9px] shadow-card" />
      <span className="text-[17px] font-semibold tracking-tight">
        Camel<span className="text-brand">AML</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="glass-nav sticky top-0 z-50 border-b border-border">
      <div className="container-page flex h-14 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-3 py-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-muted data-[status=active]:text-foreground"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <SearchButton />
          <ThemeToggle />
          <Link
            to="/sign-in"
            className="ml-1 hidden rounded-full bg-primary px-4 py-1.5 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-85 sm:inline-flex"
          >
            Sign In
          </Link>
          <button
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="animate-page-in h-[calc(100dvh-3.5rem)] border-t border-border bg-background xl:hidden">
          <nav className="container-page flex flex-col py-4">
            {[...navItems, { to: "/about", label: "About" } as const, { to: "/sign-in", label: "Sign In" } as const].map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: n.to === "/" }}
                className="border-b border-border py-4 text-2xl font-semibold tracking-tight text-muted-foreground data-[status=active]:text-foreground"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
