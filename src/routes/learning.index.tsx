import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Chips, EmptyState, ModuleCard, PageHero, SearchField } from "@/components/site/blocks";
import { learningCategories, modules } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/learning/")({
  head: () => pageMeta("Learning Centre", "Structured AML and KYC learning modules from fundamentals to cryptocurrency AML, with progress tracking."),
  component: LearningPage,
});

function LearningPage() {
  const [cat, setCat] = useState("All");
  const [level, setLevel] = useState("All");
  const [q, setQ] = useState("");
  const list = modules.filter(
    (m) => (cat === "All" || m.category === cat) && (level === "All" || m.level === level) && (m.title + m.desc).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <PageHero eyebrow="Learning Centre" title="Build real AML expertise." desc="Nine structured modules covering the full compliance lifecycle. Your progress is saved in this browser.">
        <div className="mt-8">
          <SearchField value={q} onChange={setQ} placeholder="Search modules…" />
        </div>
      </PageHero>
      <section className="container-page">
        <div className="mb-8 space-y-4">
          <Chips label="Category" options={["All", ...learningCategories]} value={cat} onChange={setCat} />
          <Chips label="Level" options={["All", "Beginner", "Intermediate", "Advanced"]} value={level} onChange={setLevel} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((m) => (
            <ModuleCard key={m.slug} m={m} index={modules.indexOf(m)} />
          ))}
          {list.length === 0 && (
            <EmptyState
              title="No modules match."
              onReset={() => {
                setCat("All");
                setLevel("All");
                setQ("");
              }}
            />
          )}
        </div>
      </section>
    </>
  );
}
