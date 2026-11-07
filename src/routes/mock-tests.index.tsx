import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle } from "lucide-react";
import { EmptyState, MockTestCard, PageHero } from "@/components/site/blocks";
import { listMockTests } from "@/lib/assessments.functions";
import { pageMeta } from "@/lib/seo";

const mockQuery = queryOptions({ queryKey: ["mock-tests"], queryFn: () => listMockTests() });

export const Route = createFileRoute("/mock-tests/")({
  head: () => pageMeta("Mock Examinations", "Independent timed AML practice examinations: CAMS-style, KYC analyst, transaction monitoring, NISM XXIV and sanctions."),
  loader: ({ context }) => context.queryClient.ensureQueryData(mockQuery),
  component: MockTestsPage,
  pendingComponent: () => <p className="container-page py-20 text-center text-muted-foreground">Loading examinations…</p>,
  errorComponent: () => (
    <div className="container-page py-20 text-center">
      <p className="font-medium">Examinations couldn't be loaded right now.</p>
      <button className="mt-3 text-sm font-medium text-brand" onClick={() => window.location.reload()}>
        Try again
      </button>
    </div>
  ),
  notFoundComponent: () => <p className="container-page py-20 text-center">No examinations found.</p>,
});

function MockTestsPage() {
  const { data: mockTests } = useSuspenseQuery(mockQuery);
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
          {mockTests.length === 0 && <EmptyState title="No examinations are published yet." />}
        </div>
      </section>
    </>
  );
}
