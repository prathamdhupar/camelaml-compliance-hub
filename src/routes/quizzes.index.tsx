import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FileQuestion, Timer } from "lucide-react";
import { useState } from "react";
import { Chips, EmptyState, LevelBadge, PageHero } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";
import { listQuizzes } from "@/lib/assessments.functions";
import { pageMeta } from "@/lib/seo";

const quizzesQuery = queryOptions({ queryKey: ["quizzes"], queryFn: () => listQuizzes() });

export const Route = createFileRoute("/quizzes/")({
  head: () => pageMeta("AML Quizzes", "Scenario-based AML, KYC, sanctions and crypto quizzes at beginner, intermediate and advanced levels."),
  loader: ({ context }) => context.queryClient.ensureQueryData(quizzesQuery),
  component: QuizzesPage,
  pendingComponent: () => <p className="container-page py-20 text-center text-muted-foreground">Loading quizzes…</p>,
  errorComponent: () => (
    <div className="container-page py-20 text-center">
      <p className="font-medium">Quizzes couldn't be loaded right now.</p>
      <button className="mt-3 text-sm font-medium text-brand" onClick={() => window.location.reload()}>
        Try again
      </button>
    </div>
  ),
  notFoundComponent: () => <p className="container-page py-20 text-center">No quizzes found.</p>,
});

function QuizzesPage() {
  const { data: quizzes } = useSuspenseQuery(quizzesQuery);
  const [level, setLevel] = useState("All");
  const [topic, setTopic] = useState("All");
  const list = quizzes.filter((q) => (level === "All" || q.level === level) && (topic === "All" || q.topic === topic));
  return (
    <>
      <PageHero eyebrow="Quizzes" title="Quick checks. Lasting knowledge." desc="Original practice questions with an explanation after each answer." />
      <section className="container-page">
        <div className="mb-8 space-y-4">
          <Chips label="Level" options={["All", "Beginner", "Intermediate", "Advanced"]} value={level} onChange={setLevel} />
          <Chips label="Category" options={["All", ...new Set(quizzes.map((q) => q.topic))]} value={topic} onChange={setTopic} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((q) => (
            <div key={q.slug} className="surface-card card-hover flex flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{q.topic}</span>
                <LevelBadge level={q.level} />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{q.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{q.desc}</p>
              <div className="mt-5 flex gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <FileQuestion className="h-3.5 w-3.5" /> {q.questionCount} questions
                </span>
                <span className="inline-flex items-center gap-1">
                  <Timer className="h-3.5 w-3.5" /> ~{q.mins} min
                </span>
              </div>
              <Button asChild variant="pill" className="mt-5">
                <Link to="/quizzes/$slug" params={{ slug: q.slug }}>
                  Start Quiz
                </Link>
              </Button>
            </div>
          ))}
          {list.length === 0 && (
            <EmptyState
              title={quizzes.length === 0 ? "No quizzes are published yet." : "No quizzes match."}
              onReset={
                quizzes.length === 0
                  ? undefined
                  : () => {
                      setLevel("All");
                      setTopic("All");
                    }
              }
            />
          )}
        </div>
      </section>
    </>
  );
}
