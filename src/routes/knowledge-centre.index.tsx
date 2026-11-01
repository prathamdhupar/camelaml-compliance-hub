import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Chips, EmptyState, PageHero, SearchField } from "@/components/site/blocks";
import { topics } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/knowledge-centre/")({
  head: () => pageMeta("Knowledge Centre", "Searchable AML/KYC reference library: FATF, PMLA, RBI, OFAC, UN sanctions, CDD/EDD, STR vs CTR, UBO and PEPs."),
  component: KnowledgePage,
});

function KnowledgePage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const list = topics.filter((t) => (cat === "All" || t.category === cat) && (t.term + t.def).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHero eyebrow="Knowledge Centre" title="The AML reference library." desc="Definitions, explanations and examples for the frameworks and terms you meet every day.">
        <div className="mt-8">
          <SearchField value={q} onChange={setQ} placeholder="Search topics…" />
        </div>
      </PageHero>
      <section className="container-page">
        <div className="mb-8">
          <Chips label="Type" options={["All", "Regulation", "Sanctions", "Concept", "Glossary"]} value={cat} onChange={setCat} />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <Link key={t.slug} to="/knowledge-centre/$slug" params={{ slug: t.slug }} className="surface-card card-hover p-6">
              <p className="text-xs text-muted-foreground">{t.category}</p>
              <h3 className="mt-2 text-lg font-semibold">{t.term}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{t.def}</p>
            </Link>
          ))}
          {list.length === 0 && (
            <EmptyState
              title={`No topics match “${q}”.`}
              onReset={() => {
                setQ("");
                setCat("All");
              }}
            />
          )}
        </div>
      </section>
    </>
  );
}
