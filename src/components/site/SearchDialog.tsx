import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { searchContent } from "@/lib/content";

export function SearchButton() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const results = searchContent(q);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (to: string) => {
    setOpen(false);
    setQ("");
    navigate({ to });
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Search"
        className="flex h-9 shrink-0 items-center gap-2 rounded-full px-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted lg:border lg:border-border lg:bg-surface lg:px-3"
      >
        <Search className="h-[17px] w-[17px]" />
        <span className="hidden lg:inline">Search</span>
        <kbd className="hidden rounded bg-muted px-1.5 text-[11px] lg:inline">⌘K</kbd>
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl gap-0 overflow-hidden rounded-2xl p-0">
          <DialogTitle className="sr-only">Search CamelAML</DialogTitle>
          <div className="flex items-center gap-3 border-b border-border px-5">
            <Search className="h-5 w-5 text-muted-foreground" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && results[0] && go(results[0].to)}
              placeholder="Search news, modules, case studies, glossary…"
              className="h-14 w-full bg-transparent text-[15px] outline-hidden placeholder:text-muted-foreground"
            />
          </div>
          <div className="max-h-80 overflow-y-auto p-2">
            {!q && (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                Try “sanctions”, “KYC” or “structuring”.
              </p>
            )}
            {q && results.length === 0 && (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">No results for “{q}”.</p>
            )}
            {results.slice(0, 10).map((r) => (
              <button
                key={r.type + r.title}
                onClick={() => go(r.to)}
                className="group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-muted"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{r.title}</span>
                  <span className="text-xs text-muted-foreground">{r.type}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100" />
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
