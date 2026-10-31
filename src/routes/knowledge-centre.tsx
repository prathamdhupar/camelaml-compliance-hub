import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { PageHero } from "@/components/site/blocks";
import { knowledge } from "@/lib/content";

export const Route = createFileRoute("/knowledge-centre")({
  head: () => ({
    meta: [
      { title: "Knowledge Centre — CamelAML" },
      { name: "description", content: "AML and KYC glossary and reference material for compliance professionals." },
      { property: "og:title", content: "Knowledge Centre — CamelAML" },
      { property: "og:description", content: "AML and KYC glossary and reference material for compliance professionals." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: KnowledgeCentrePage,
});

function KnowledgeCentrePage() {
  const [q, setQ] = useState("");
  const list = knowledge.filter((k) => (k.term + k.def).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHero eyebrow="Knowledge Centre" title="The AML glossary." desc="Precise definitions of the terms you meet every day in financial crime compliance.">
        <div className="mt-8 flex max-w-md items-center gap-3 rounded-full border border-border bg-surface px-4 shadow-card">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter terms…" className="h-11 w-full bg-transparent text-sm outline-hidden" />
        </div>
      </PageHero>
      <section className="container-page grid gap-4 md:grid-cols-2">
        {list.map((k) => (
          <div key={k.term} className="surface-card p-6">
            <h3 className="text-lg font-semibold">{k.term}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{k.def}</p>
          </div>
        ))}
        {list.length === 0 && <p className="text-sm text-muted-foreground">No matching terms.</p>}
      </section>
    </>
  );
}
