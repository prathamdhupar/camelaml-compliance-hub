import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/blocks";
import { QuizPreview } from "@/components/site/QuizPreview";
import { quizzes } from "@/lib/content";

export const Route = createFileRoute("/quizzes")({
  head: () => ({
    meta: [
      { title: "Quizzes — CamelAML" },
      { name: "description", content: "Scenario-based AML and KYC quizzes with instant explanations." },
      { property: "og:title", content: "Quizzes — CamelAML" },
      { property: "og:description", content: "Scenario-based AML and KYC quizzes with instant explanations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuizzesPage,
});

function QuizzesPage() {
  return (
    <>
      <PageHero eyebrow="Quizzes" title="Quick checks. Lasting knowledge." desc="Answer real-world scenarios and see the reasoning behind every answer." />
      <section className="container-page grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div className="grid content-start gap-3">
          {quizzes.map((q) => (
            <div key={q.slug} className="surface-card flex items-center justify-between gap-4 p-5">
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{q.topic}</p>
                <p className="mt-1 font-semibold">{q.title}</p>
              </div>
              <p className="shrink-0 text-xs text-muted-foreground">{q.questions} Qs · {q.mins} min</p>
            </div>
          ))}
          <p className="text-xs text-muted-foreground">Full quizzes open once accounts are enabled.</p>
        </div>
        <QuizPreview />
      </section>
    </>
  );
}
