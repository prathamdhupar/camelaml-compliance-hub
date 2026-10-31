import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { NewsCard, PageHero } from "@/components/site/blocks";
import { news } from "@/lib/content";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "AML News — CamelAML" },
      { name: "description", content: "Demonstration AML news and typology briefings for compliance teams." },
      { property: "og:title", content: "AML News — CamelAML" },
      { property: "og:description", content: "Demonstration AML news and typology briefings for compliance teams." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const cats = ["All", ...Array.from(new Set(news.map((n) => n.category)))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? news : news.filter((n) => n.category === cat);
  return (
    <>
      <PageHero eyebrow="AML News" title="Financial crime, explained clearly." desc="Briefings on enforcement, typologies and regulatory change. These sample articles illustrate the format; live editorial content is not yet connected." />
      <section className="container-page">
        <div className="mb-8 flex gap-2 overflow-x-auto pb-1">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`shrink-0 rounded-full px-4 py-1.5 text-sm transition-colors ${cat === c ? "bg-primary text-primary-foreground" : "border border-border bg-surface hover:bg-muted"}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => <NewsCard key={a.slug} a={a} />)}
        </div>
      </section>
    </>
  );
}
