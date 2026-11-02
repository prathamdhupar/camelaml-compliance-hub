import { createFileRoute, notFound } from "@tanstack/react-router";
import { AlertTriangle, ArrowDownLeft, ArrowUpRight, CheckCircle2, HelpCircle, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { BackLink, DemoBadge, DetailNotFound, LevelBadge } from "@/components/site/blocks";
import { caseStudies } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/case-studies/$slug")({
  loader: ({ params }) => {
    const c = caseStudies.find((x) => x.slug === params.slug);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData }) =>
    loaderData ? pageMeta(`${loaderData.title} — Investigation`, loaderData.lesson) : { meta: [{ title: "Case unavailable — CamelAML" }, { name: "robots", content: "noindex" }] },
  component: CasePage,
  notFoundComponent: () => <DetailNotFound what="case" to="/case-studies" label="Back to Investigation Lab" />,
  errorComponent: () => <DetailNotFound what="case" to="/case-studies" label="Back to Investigation Lab" />,
});

const decisions = [
  { id: "close", label: "Close — no concern", icon: CheckCircle2 },
  { id: "info", label: "Request more information", icon: HelpCircle },
  { id: "escalate", label: "Escalate / consider STR", icon: ShieldAlert },
] as const;

function CasePage() {
  const c = Route.useLoaderData();
  const noteKey = `camelaml-notes-${c.slug}`;
  const [notes, setNotes] = useState("");
  const [decision, setDecision] = useState<string | null>(null);
  const [showFlags, setShowFlags] = useState(false);

  useEffect(() => {
    setNotes(localStorage.getItem(noteKey) ?? "");
  }, [noteKey]);
  useEffect(() => {
    localStorage.setItem(noteKey, notes);
  }, [noteKey, notes]);

  const profile: [string, string][] = [
    ["Customer", c.customer.name],
    ["Type", c.customer.type],
    ["Occupation", c.customer.occupation],
    ["Customer since", c.customer.since],
    ["Risk rating", c.customer.risk],
    ["Expected activity", c.customer.expected],
  ];

  return (
    <div className="container-page pb-10 pt-12 md:pt-16">
      <BackLink to="/case-studies" label="Investigation Lab" />
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <p className="eyebrow">{c.tag}</p>
        <LevelBadge level={c.level} />
        <DemoBadge />
      </div>
      <h1 className="mt-3 text-4xl font-semibold md:text-5xl">{c.title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        {c.region} · {c.amount} under review · Fictional scenario
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <section className="surface-card p-6">
            <h2 className="font-semibold">Customer profile</h2>
            <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {profile.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-muted-foreground">{k}</dt>
                  <dd className="text-sm font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 rounded-xl bg-muted p-3 text-sm text-muted-foreground">{c.customer.notes}</p>
          </section>

          <section className="surface-card overflow-hidden">
            <h2 className="p-6 pb-3 font-semibold">Transaction overview</h2>
            <ul className="divide-y divide-border">
              {c.transactions.map((t, n) => (
                <li key={n} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-6 py-3">
                  <span className={`grid h-8 w-8 place-items-center rounded-full ${t.dir === "in" ? "bg-success/12 text-success" : "bg-brand-soft text-brand"}`}>
                    {t.dir === "in" ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm">{t.desc}</span>
                    <span className="text-xs text-muted-foreground">{t.date}</span>
                  </span>
                  <span className="font-mono text-sm">{t.amount}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="surface-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Red flags</h2>
              <button onClick={() => setShowFlags(!showFlags)} className="text-sm font-medium text-brand">
                {showFlags ? "Hide" : "Reveal"}
              </button>
            </div>
            {showFlags ? (
              <ul className="animate-page-in mt-4 space-y-2">
                {c.redFlags.map((f) => (
                  <li key={f} className="flex gap-2 text-sm">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    {f}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">Try identifying them yourself first, then reveal to compare.</p>
            )}
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-20 lg:self-start">
          <section className="surface-card p-6">
            <h2 className="font-semibold">Investigation questions</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
              {c.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
          </section>
          <section className="surface-card p-6">
            <h2 className="font-semibold">Analyst workspace</h2>
            <label htmlFor="notes" className="mt-3 block text-xs text-muted-foreground">
              Analyst notes (saved in this browser)
            </label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={6}
              placeholder="Summarise the activity, your findings and rationale…"
              className="mt-2 w-full resize-y rounded-xl border border-input bg-background p-3 text-sm outline-hidden focus:ring-2 focus:ring-ring"
            />
            <p className="mt-4 text-xs font-medium text-muted-foreground">Analyst decision</p>
            <div className="mt-2 grid gap-2">
              {decisions.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDecision(d.id)}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors ${decision === d.id ? "border-brand bg-brand-soft" : "border-border hover:bg-muted"}`}
                >
                  <d.icon className="h-4 w-4" /> {d.label}
                </button>
              ))}
            </div>
            {decision && (
              <div className="animate-page-in mt-4 rounded-xl bg-muted p-4 text-sm">
                <p className="font-semibold">{decision === c.recommended ? "Aligned with the model answer." : "Different from the model answer."}</p>
                <p className="mt-1 text-muted-foreground">
                  <span className="text-foreground">Model answer: {decisions.find((d) => d.id === c.recommended)?.label}.</span> {c.rationale}
                </p>
              </div>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
