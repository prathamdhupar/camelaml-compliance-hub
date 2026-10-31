import { createFileRoute } from "@tanstack/react-router";
import { CaseCard, PageHero } from "@/components/site/blocks";
import { caseStudies } from "@/lib/content";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies — CamelAML" },
      { name: "description", content: "Illustrative AML case studies on laundering schemes and control failures." },
      { property: "og:title", content: "Case Studies — CamelAML" },
      { property: "og:description", content: "Illustrative AML case studies on laundering schemes and control failures." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaseStudiesPage,
});

function CaseStudiesPage() {
  return (
    <>
      <PageHero eyebrow="Case Studies" title="Anatomy of a scheme." desc="Illustrative cases showing how laundering networks operate and which controls could have caught them earlier." />
      <section className="container-page grid gap-5 md:grid-cols-3">
        {caseStudies.map((c) => <CaseCard key={c.slug} c={c} />)}
      </section>
    </>
  );
}
