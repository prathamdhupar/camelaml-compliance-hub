import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Clock } from "lucide-react";
import { useState } from "react";
import { BackLink, DetailNotFound, LevelBadge, ProgressBar } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";
import { modules, quizzes } from "@/lib/content";
import { useModuleProgress } from "@/lib/progress";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/learning/$slug")({
  loader: ({ params }) => {
    const m = modules.find((x) => x.slug === params.slug);
    if (!m) throw notFound();
    return m;
  },
  head: ({ loaderData }) =>
    loaderData ? pageMeta(loaderData.title, loaderData.desc) : { meta: [{ title: "Module unavailable — CamelAML" }, { name: "robots", content: "noindex" }] },
  component: ModulePage,
  notFoundComponent: () => <DetailNotFound what="module" to="/learning" label="Back to Learning" />,
  errorComponent: () => <DetailNotFound what="module" to="/learning" label="Back to Learning" />,
});

function ModulePage() {
  const m = Route.useLoaderData();
  const { done, toggle, pct } = useModuleProgress(m.slug, m.syllabus.length);
  const [active, setActive] = useState<number | null>(null);
  const next = m.syllabus.findIndex((_, i) => !done.includes(i));
  const quiz = quizzes[0]!;

  return (
    <div className="container-page pb-10 pt-12 md:pt-16">
      <BackLink to="/learning" label="Learning Centre" />
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <p className="eyebrow">{m.category}</p>
            <LevelBadge level={m.level} />
          </div>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{m.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{m.desc}</p>

          <h2 className="mt-12 text-xl font-semibold">Lessons</h2>
          <ol className="mt-4 space-y-2.5">
            {m.syllabus.map((l, i) => {
              const isDone = done.includes(i);
              return (
                <li key={l.title} className="surface-card overflow-hidden">
                  <div className="flex items-center gap-4 p-4">
                    <button
                      onClick={() => toggle(i)}
                      aria-label={isDone ? `Mark ${l.title} incomplete` : `Mark ${l.title} complete`}
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-colors ${isDone ? "border-brand bg-brand text-brand-foreground" : "border-border hover:border-brand"}`}
                    >
                      {isDone ? <Check className="h-4 w-4" /> : <span className="text-xs text-muted-foreground">{i + 1}</span>}
                    </button>
                    <button onClick={() => setActive(active === i ? null : i)} className="min-w-0 flex-1 text-left">
                      <span className="block font-medium">{l.title}</span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" /> {l.mins} min
                      </span>
                    </button>
                  </div>
                  {active === i && (
                    <div className="animate-page-in border-t border-border bg-muted/40 p-5 text-sm text-muted-foreground">
                      <p>
                        Lesson content placeholder for <strong className="text-foreground">{l.title}</strong>. Full lesson text, videos and
                        worked examples will be added when the content library is connected.
                      </p>
                      {!isDone && (
                        <Button variant="pill" size="sm" className="mt-4" onClick={() => toggle(i)}>
                          Mark as complete
                        </Button>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="surface-card p-6">
            <p className="text-sm font-semibold">Your progress</p>
            <p className="mt-3 text-4xl font-semibold tracking-tight">{pct}%</p>
            <ProgressBar value={pct} />
            <p className="mt-2 text-xs text-muted-foreground">
              {done.length} of {m.syllabus.length} lessons · {m.hours} hrs total
            </p>
            <Button variant="brand" size="xl" className="mt-6 w-full" onClick={() => setActive(next === -1 ? 0 : next)}>
              {pct === 0 ? "Start Learning" : pct === 100 ? "Review module" : "Continue"}
            </Button>
            <h3 className="mt-8 text-sm font-semibold">You will learn to</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {m.outcomes.map((o) => (
                <li key={o} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  {o}
                </li>
              ))}
            </ul>
            <Link to="/quizzes/$slug" params={{ slug: quiz.slug }} className="mt-6 block text-sm font-medium text-brand">
              Test yourself with a quiz →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
