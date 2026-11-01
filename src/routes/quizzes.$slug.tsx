import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { useState } from "react";
import { BackLink, DetailNotFound, ProgressBar } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";
import { getQuestions, quizzes, scoreAnswers } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/quizzes/$slug")({
  loader: ({ params }) => {
    const quiz = quizzes.find((q) => q.slug === params.slug);
    if (!quiz) throw notFound();
    return quiz;
  },
  head: ({ loaderData }) =>
    loaderData ? pageMeta(`${loaderData.title} Quiz`, loaderData.desc) : { meta: [{ title: "Quiz unavailable — CamelAML" }, { name: "robots", content: "noindex" }] },
  component: QuizRunner,
  notFoundComponent: () => <DetailNotFound what="quiz" to="/quizzes" label="Back to Quizzes" />,
  errorComponent: () => <DetailNotFound what="quiz" to="/quizzes" label="Back to Quizzes" />,
});

function QuizRunner() {
  const quiz = Route.useLoaderData();
  const qs = getQuestions(quiz.questionIds);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  const q = qs[i];

  if (!q) return <DetailNotFound what="quiz" to="/quizzes" label="Back to Quizzes" />;

  if (finished) {
    const score = scoreAnswers(qs, answers);
    const pct = Math.round((score / qs.length) * 100);
    return (
      <div className="container-page max-w-3xl py-14">
        <div className="surface-card p-8 text-center md:p-10">
          <p className="eyebrow">Score summary</p>
          <p className="mt-4 text-6xl font-semibold tracking-tight">
            {score}
            <span className="text-muted-foreground">/{qs.length}</span>
          </p>
          <p className="mt-2 text-muted-foreground">{pct >= 80 ? "Excellent work." : pct >= 50 ? "Good effort — review the explanations below." : "Keep practising — the Learning Centre can help."}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              variant="pill"
              onClick={() => {
                setAnswers({});
                setI(0);
                setFinished(false);
              }}
            >
              Retake quiz
            </Button>
            <Button asChild variant="pill-outline">
              <Link to="/quizzes">All quizzes</Link>
            </Button>
          </div>
        </div>
        <div className="mt-8 space-y-3">
          {qs.map((x, n) => {
            const ok = answers[x.id] === x.answer;
            return (
              <div key={x.id} className="surface-card p-5">
                <p className="flex gap-2 font-medium">
                  {ok ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> : <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />}
                  {n + 1}. {x.q}
                </p>
                <p className="mt-2 pl-6 text-sm text-muted-foreground">
                  Correct answer: <span className="text-foreground">{x.options[x.answer]}</span>. {x.explain}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const picked = answers[q.id];
  const answered = picked !== undefined;
  return (
    <div className="container-page max-w-3xl py-12">
      <BackLink to="/quizzes" label="Quizzes" />
      <div className="mt-6 flex items-center justify-between text-sm">
        <h1 className="font-semibold">{quiz.title}</h1>
        <span className="text-muted-foreground">
          Question {i + 1} of {qs.length}
        </span>
      </div>
      <ProgressBar value={((i + 1) / qs.length) * 100} />
      <div key={q.id} className="surface-card animate-page-in mt-6 p-6 md:p-8">
        <p className="text-xl font-medium leading-snug">{q.q}</p>
        <div className="mt-6 grid gap-2.5">
          {q.options.map((o, n) => {
            const tone = !answered
              ? "border-border hover:border-foreground/30 hover:bg-muted"
              : n === q.answer
                ? "border-success bg-success/10"
                : n === picked
                  ? "border-destructive bg-destructive/10"
                  : "border-border opacity-50";
            return (
              <button key={o} disabled={answered} onClick={() => setAnswers({ ...answers, [q.id]: n })} className={`rounded-xl border px-4 py-3 text-left text-[15px] transition-all ${tone}`}>
                {o}
              </button>
            );
          })}
        </div>
        {answered && (
          <p className="animate-page-in mt-5 rounded-xl bg-muted p-4 text-sm text-muted-foreground">
            <strong className="text-foreground">{picked === q.answer ? "Correct." : "Not quite."}</strong> {q.explain}
          </p>
        )}
      </div>
      <div className="mt-6 flex justify-between">
        <Button variant="pill-outline" disabled={i === 0} onClick={() => setI(i - 1)}>
          Previous
        </Button>
        {i < qs.length - 1 ? (
          <Button variant="pill" disabled={!answered} onClick={() => setI(i + 1)}>
            Next
          </Button>
        ) : (
          <Button variant="brand" disabled={!answered} onClick={() => setFinished(true)}>
            See results
          </Button>
        )}
      </div>
    </div>
  );
}
