import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle } from "lucide-react";
import { MockTestCard, PageHero } from "@/components/site/blocks";
import { mockTests } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/mock-tests/")({
  head: () => pageMeta("Mock Examinations", "Independent timed AML practice examinations: CAMS-style, KYC analyst, transaction monitoring, NISM XXIV and sanctions."),
  component: MockTestsPage,
});

function MockTestsPage() {
  return (
    <>
      <PageHero eyebrow="Mock Examinations" title="Exam-ready, before exam day." desc="Timed practice with a question palette, mark-for-review and a full results breakdown." />
      <section className="container-page">
        <div className="mb-8 flex gap-3 rounded-2xl border border-border bg-brand-soft p-4 text-sm">
          <AlertTriangle className="h-5 w-5 shrink-0 text-brand" />
          <p>
            These are <strong>independent practice examinations</strong> using original questions. They are not official examination papers and are not
            endorsed by ACAMS, NISM or any certifying body.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {mockTests.map((t) => (
            <MockTestCard key={t.slug} t={t} />
          ))}
        </div>
      </section>
    </>
  );
}
