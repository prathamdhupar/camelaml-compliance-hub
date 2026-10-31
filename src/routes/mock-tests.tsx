import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon, MockTestCard, PageHero } from "@/components/site/blocks";
import { mockTests } from "@/lib/content";

export const Route = createFileRoute("/mock-tests")({
  head: () => ({
    meta: [
      { title: "Mock Tests — CamelAML" },
      { name: "description", content: "Timed AML certification-style mock tests for analysts and investigators." },
      { property: "og:title", content: "Mock Tests — CamelAML" },
      { property: "og:description", content: "Timed AML certification-style mock tests for analysts and investigators." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MockTestsPage,
});

function MockTestsPage() {
  return (
    <>
      <PageHero eyebrow="Mock Tests" title="Exam-ready, before exam day." desc="Timed, full-length assessments with detailed score breakdowns by domain." />
      <section className="container-page">
        <div className="grid gap-5 md:grid-cols-3">
          {mockTests.map((t) => <MockTestCard key={t.slug} t={t} />)}
        </div>
        <ComingSoon what="Timed test sessions and scoring" />
      </section>
    </>
  );
}
