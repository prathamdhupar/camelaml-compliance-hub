import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Flag, Timer } from "lucide-react";
import { useEffect, useState } from "react";
import { BackLink, DetailNotFound } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";
import { getQuestions, mockTests, scoreAnswers } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/mock-tests/$slug")({
  loader: ({ params }) => {
    const t = mockTests.find((x) => x.slug === params.slug);
    if (!t) throw notFound();
    return t;
  },
  head: ({ loaderData }) =>
    loaderData ? pageMeta(loaderData.title, loaderData.note) : { meta: [{ title: "Exam unavailable — CamelAML" }, { name: "robots", content: "noindex" }] },
  component: ExamPage,
  notFoundComponent: () => <DetailNotFound what="examination" to="/mock-tests" label="Back to Mock Tests" />,
  errorComponent: () => <DetailNotFound what="examination" to="/mock-tests" label="Back to Mock Tests" />,
});

type Phase = "intro" | "exam" | "confirm" | "done";

function ExamPage() {
  const t = Route.useLoaderData();
  const qs = getQuestions(t.questionIds);
  const [phase, setPhase] = useState<Phase>("intro");
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flags, setFlags] = useState<Set<string>>(new Set());
  const [left, setLeft] = useState(t.mins * 60);

  useEffect(() => {
    if (phase !== "exam" && phase !== "confirm") return;
    const id = setInterval(() => setLeft((s) => (s <= 1 ? 0 : s - 1)), 1000);
    return () => clearInterval(id);
  }, [phase]);
  useEffect(() => {
    if (left === 0 && (phase === "exam" || phase === "confirm")) setPhase("done");
  }, [left, phase]);

  const restart = () => {
    setAnswers({});
    setFlags(new Set());
    setI(0);
    setLeft(t.mins * 60);
    setPhase("intro");
  };

  if (phase === "intro")
    return (
      <div className="container-page max-w-3xl py-12">
        <BackLink to="/mock-tests" label="Mock Examinations" />
        <div className="surface-card mt-6 p-8 md:p-10">
          <p className="eyebrow">{t.difficulty}</p>
          <h1 className="mt-3 text-3xl font-semibold md:text-4xl">{t.title}</h1>
          <p className="mt-3 text-muted-foreground">{t.note}</p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              [t.questions, "Questions"],
              [t.mins, "Minutes"],
              ["70%", "Pass mark"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-muted p-4">
                <p className="text-2xl font-semibold">{v}</p>
                <p className="text-xs text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-8 font-semibold">Instructions</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
            {t.instructions.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <Button variant="brand" size="xl" className="mt-8 w-full sm:w-auto" onClick={() => setPhase("exam")}>
            Start Examination
          </Button>
        </div>
      </div>
    );

  if (phase === "done") {
    const score = scoreAnswers(qs, answers);
    const pct = Math.round((score / qs.length) * 100);
    const topics = [...new Set(qs.map((q) => q.topic))].map((topic) => {
      const sub = qs.filter((q) => q.topic === topic);
      return { topic, score: scoreAnswers(sub, answers), total: sub.length };
    });
    return (
      <div className="container-page max-w-3xl py-12">
        <div className="surface-card p-8 text-center md:p-10">
          <p className="eyebrow">Examination submitted</p>
          <p className="mt-4 text-6xl font-semibold tracking-tight">{pct}%</p>
          <p className={`mt-2 font-medium ${pct >= 70 ? "text-success" : "text-destructive"}`}>{pct >= 70 ? "Pass" : "Below pass mark"}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {score} of {qs.length} correct · {Object.keys(answers).length} answered
          </p>
          <div className="mt-8 space-y-3 text-left">
            {topics.map((d) => (
              <div key={d.topic}>
                <div className="flex justify-between text-sm">
                  <span>{d.topic}</span>
                  <span className="text-muted-foreground">
                    {d.score}/{d.total}
                  </span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full bg-brand" style={{ width: `${(d.score / d.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="pill" onClick={restart}>
              Retake
            </Button>
            <Button asChild variant="pill-outline">
              <Link to="/mock-tests">All examinations</Link>
            </Button>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">Independent practice result. Not an official score.</p>
        </div>
      </div>
    );
  }

  const q = qs[i]!;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const toggleFlag = () => {
    const n = new Set(flags);
    if (n.has(q.id)) n.delete(q.id);
    else n.add(q.id);
    setFlags(n);
  };
  const unanswered = qs.length - Object.keys(answers).length;

  return (
    <div className="container-page py-8">
      <div className="surface-card mb-6 flex items-center justify-between gap-4 px-5 py-3">
        <p className="min-w-0 truncate text-sm font-semibold">{t.title}</p>
        <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 font-mono text-sm ${left < 60 ? "bg-destructive/10 text-destructive" : "bg-muted"}`}>
          <Timer className="h-4 w-4" /> {mm}:{ss}
        </span>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <div>
          <div key={q.id} className="surface-card animate-page-in p-6 md:p-8">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                Question {i + 1} of {qs.length} · {q.topic}
              </span>
              <button onClick={toggleFlag} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${flags.has(q.id) ? "bg-brand-soft text-brand" : "hover:bg-muted"}`}>
                <Flag className="h-3.5 w-3.5" /> {flags.has(q.id) ? "Marked for review" : "Mark for review"}
              </button>
            </div>
            <p className="mt-4 text-xl font-medium leading-snug">{q.q}</p>
            <div className="mt-6 grid gap-2.5">
              {q.options.map((o, n) => (
                <button
                  key={o}
                  onClick={() => setAnswers({ ...answers, [q.id]: n })}
                  className={`rounded-xl border px-4 py-3 text-left text-[15px] transition-all ${answers[q.id] === n ? "border-brand bg-brand-soft" : "border-border hover:bg-muted"}`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5 flex justify-between">
            <Button variant="pill-outline" disabled={i === 0} onClick={() => setI(i - 1)}>
              Previous
            </Button>
            {i < qs.length - 1 ? (
              <Button variant="pill" onClick={() => setI(i + 1)}>
                Next
              </Button>
            ) : (
              <Button variant="brand" onClick={() => setPhase("confirm")}>
                Finish
              </Button>
            )}
          </div>
        </div>
        <aside className="surface-card h-fit p-5">
          <p className="text-sm font-semibold">Question palette</p>
          <div className="mt-4 grid grid-cols-6 gap-2">
            {qs.map((x, n) => (
              <button
                key={x.id}
                onClick={() => setI(n)}
                aria-label={`Go to question ${n + 1}`}
                className={`relative h-9 rounded-lg text-xs font-medium transition-colors ${n === i ? "ring-2 ring-ring" : ""} ${answers[x.id] !== undefined ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-secondary"}`}
              >
                {n + 1}
                {flags.has(x.id) && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-brand" />}
              </button>
            ))}
          </div>
          <div className="mt-4 space-y-1 text-xs text-muted-foreground">
            <p>■ Answered: {Object.keys(answers).length}</p>
            <p>● Marked: {flags.size}</p>
          </div>
          <Button variant="brand" className="mt-5 w-full" onClick={() => setPhase("confirm")}>
            Submit examination
          </Button>
        </aside>
      </div>

      {phase === "confirm" && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm">
          <div className="surface-card animate-page-in w-full max-w-md p-7">
            <h2 className="text-xl font-semibold">Submit examination?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {unanswered > 0 ? `${unanswered} question(s) unanswered. ` : "All questions answered. "}
              {flags.size > 0 && `${flags.size} marked for review. `}You can't change answers after submitting.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="pill-outline" onClick={() => setPhase("exam")}>
                Keep reviewing
              </Button>
              <Button variant="brand" onClick={() => setPhase("done")}>
                Submit
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
