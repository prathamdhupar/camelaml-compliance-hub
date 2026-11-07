import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check, X } from "lucide-react";
import { useState } from "react";
import { AttemptHistory } from "@/components/site/AttemptHistory";
import { BackLink, DetailNotFound, ProgressBar } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";
import { useAuthUser } from "@/hooks/use-auth";
import { getQuiz, submitQuiz, type ScoreResult } from "@/lib/assessments.functions";
import { pageMeta } from "@/lib/seo";

const quizQuery = (slug: string) => queryOptions({ queryKey: ["quiz", slug], queryFn: () => getQuiz({ data: slug }) });

export const Route = createFileRoute("/quizzes/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(quizQuery(params.slug)),
  head: ({ loaderData }) =>
    loaderData
      ? pageMeta(`${loaderData.quiz.title} Quiz`, loaderData.quiz.desc)
      : { meta: [{ title: "Quiz unavailable — CamelAML" }, { name: "robots", content: "noindex" }] },
  component: QuizRunner,
  pendingComponent: () => <p className="container-page py-20 text-center text-muted-foreground">Loading quiz…</p>,
  notFoundComponent: () => <DetailNotFound what="quiz" to="/quizzes" label="Back to Quizzes" />,
  errorComponent: () => <DetailNotFound what="quiz" to="/quizzes" label="Back to Quizzes" />,
});

function QuizRunner() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(quizQuery(slug));
  const { quiz, questions: qs } = data;
  const { user, ready } = useAuthUser();
  const submit = useServerFn(submitQuiz);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<ScoreResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [runs, setRuns] = useState(0);

  if (qs.length === 0)
    return (
      <div className="container-page max-w-3xl py-20 text-center">
        <p className="font-medium">This quiz has no questions yet.</p>
        <Link to="/quizzes" className="mt-3 inline-block text-sm font-medium text-brand">
          Back to Quizzes
        </Link>
      </div>
    );

  if (ready && !user)
    return (
      <div className="container-page max-w-3xl py-12">
        <BackLink to="/quizzes" label="Quizzes" />
        <div className="surface-card mt-6 p-8 text-center md:p-10">
          <p className="eyebrow">{quiz.topic}</p>
          <h1 className="mt-3 text-3xl font-semibold">{quiz.title}</h1>
          <p className="mt-3 text-muted-foreground">{quiz.desc}</p>
          <p className="mt-6 text-sm text-muted-foreground">Sign in to take this quiz so your score is saved to your account.</p>
          <Button asChild variant="brand" className="mt-4">
            <Link to="/auth" search={{ redirect: `/quizzes/${slug}` }}>
              Sign in to start
            </Link>
          </Button>
        </div>
      </div>
    );

  const onSubmit = async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await submit({ data: { slug, answers } });
      if (res.ok) {
        setResult(res.result);
        setRuns((r) => r + 1);
      } else setError(res.error);
    } catch {
      setError("Couldn't submit your answers. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  if (result) {
    const pct = Math.round((result.score / result.total) * 100);
    const byId = new Map(result.review.map((r) => [r.question_id, r]));
    return (
      <div className="container-page max-w-3xl py-14">
        <div className="surface-card p-8 text-center md:p-10">
          <p className="eyebrow">Score summary · saved to your account</p>
          <p className="mt-4 text-6xl font-semibold tracking-tight">
            {result.score}
            <span className="text-muted-foreground">/{result.total}</span>
          </p>
          <p className="mt-2 text-muted-foreground">{pct >= 80 ? "Excellent work." : pct >= 50 ? "Good effort — review the explanations below." : "Keep practising — the Learning Centre can help."}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              variant="pill"
              onClick={() => {
                setAnswers({});
                setI(0);
                setResult(null);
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
            const r = byId.get(x.id);
            const ok = r && r.selected === r.correct_index;
            return (
              <div key={x.id} className="surface-card p-5">
                <p className="flex gap-2 font-medium">
                  {ok ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> : <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />}
                  {n + 1}. {x.q}
                </p>
                {r && (
                  <p className="mt-2 pl-6 text-sm text-muted-foreground">
                    {r.selected == null ? "Not answered. " : !ok ? `Your answer: ${x.options[r.selected]}. ` : ""}
                    Correct answer: <span className="text-foreground">{x.options[r.correct_index]}</span>. {r.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <AttemptHistory kind="quiz" slug={slug} refreshKey={runs} />
      </div>
    );
  }

  const q = qs[i]!;
  const picked = answers[q.id];
  const answered = picked !== undefined;
  const allAnswered = qs.every((x) => answers[x.id] !== undefined);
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
          {q.options.map((o, n) => (
            <button
              key={o}
              onClick={() => setAnswers({ ...answers, [q.id]: n })}
              className={`rounded-xl border px-4 py-3 text-left text-[15px] transition-all ${picked === n ? "border-brand bg-brand-soft" : "border-border hover:border-foreground/30 hover:bg-muted"}`}
            >
              {o}
            </button>
          ))}
        </div>
        <p className="mt-5 text-xs text-muted-foreground">Answers and explanations are shown after you submit.</p>
      </div>
      {error && <p className="mt-4 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
      <div className="mt-6 flex justify-between">
        <Button variant="pill-outline" disabled={i === 0} onClick={() => setI(i - 1)}>
          Previous
        </Button>
        {i < qs.length - 1 ? (
          <Button variant="pill" disabled={!answered} onClick={() => setI(i + 1)}>
            Next
          </Button>
        ) : (
          <Button variant="brand" disabled={!allAnswered || busy} onClick={onSubmit}>
            {busy ? "Submitting…" : "Submit answers"}
          </Button>
        )}
      </div>
    </div>
  );
}
