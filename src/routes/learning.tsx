import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon, ModuleCard, PageHero } from "@/components/site/blocks";
import { modules } from "@/lib/content";

export const Route = createFileRoute("/learning")({
  head: () => ({
    meta: [
      { title: "Learning — CamelAML" },
      { name: "description", content: "AML and KYC learning modules from foundations to advanced investigations." },
      { property: "og:title", content: "Learning — CamelAML" },
      { property: "og:description", content: "AML and KYC learning modules from foundations to advanced investigations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearningPage,
});

function LearningPage() {
  return (
    <>
      <PageHero eyebrow="Learning" title="Build real AML expertise." desc="Structured modules covering the full compliance lifecycle, from onboarding to reporting." />
      <section className="container-page">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m, i) => <ModuleCard key={m.slug} m={m} index={i} />)}
        </div>
        <ComingSoon what="Lesson playback and progress tracking" />
      </section>
    </>
  );
}
