import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CaseCard, Chips, PageHero } from "@/components/site/blocks";
import { caseStudies } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/case-studies/")({
  head: () => pageMeta("AML Investigation Lab", "Fictional AML investigation scenarios: structuring, rapid movement, PEPs, cross-border trade, crypto and mule accounts."),
  component: LabPage,
});

function LabPage() {
  const [tag, setTag] = useState("All");
  const list = caseStudies.filter((c) => tag === "All" || c.tag === tag);
  return (
    <>
      <PageHero
        eyebrow="AML Investigation Lab"
        title="Work the case. Make the call."
        desc="Fictional investigation scenarios with customer profiles, transactions and red flags. Review the evidence, take notes and record your decision."
      />
      <section className="container-page">
        <div className="mb-8">
          <Chips label="Scenario" options={["All", ...caseStudies.map((c) => c.tag)]} value={tag} onChange={setTag} />
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => (
            <CaseCard key={c.slug} c={c} />
          ))}
        </div>
      </section>
    </>
  );
}
