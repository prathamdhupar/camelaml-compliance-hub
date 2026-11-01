import { createFileRoute, Link } from "@tanstack/react-router";
import { TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import { Chips, EmptyState, NewsCard, PageHero, SearchField } from "@/components/site/blocks";
import { news, newsCategories } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/news/")({
  head: () => pageMeta("AML News", "Demonstration AML, KYC, sanctions and financial crime news briefings with filters by category, country and regulator."),
  component: NewsPage,
});

const ALL = "All";

function NewsPage() {
  const [cat, setCat] = useState(ALL);
  const [region, setRegion] = useState(ALL);
  const [reg, setReg] = useState(ALL);
  const [q, setQ] = useState("");
  const regions = [ALL, ...new Set(news.map((n) => n.region))];
  const regulators = [ALL, ...new Set(news.map((n) => n.regulator))];

  const list = useMemo(
    () =>
      news.filter(
        (n) =>
          (cat === ALL || n.category === cat) &&
          (region === ALL || n.region === region) &&
          (reg === ALL || n.regulator === reg) &&
          (n.title + n.summary).toLowerCase().includes(q.toLowerCase()),
      ),
    [cat, region, reg, q],
  );
  const filtered = cat !== ALL || region !== ALL || reg !== ALL || q !== "";
  const reset = () => {
    setCat(ALL);
    setRegion(ALL);
    setReg(ALL);
    setQ("");
  };
  const featured = news[0]!;
  const trending = news.filter((n) => n.trending);

  return (
    <>
      <PageHero
        eyebrow="AML News"
        title="Financial crime, explained clearly."
        desc="Briefings on enforcement, typologies and regulatory change. These are fictional sample articles that show the format; no live news feed is connected."
      />
      <section className="container-page">
        {!filtered && (
          <div className="mb-12 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
            <Link to="/news/$slug" params={{ slug: featured.slug }} className="surface-card card-hover hero-glow flex flex-col justify-end p-8 md:min-h-[360px] md:p-10">
              <p className="eyebrow">Featured · {featured.category}</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">{featured.title}</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">{featured.summary}</p>
              <p className="mt-6 text-xs text-muted-foreground">
                {featured.source} · {featured.date} · {featured.readMins} min read
              </p>
            </Link>
            <div className="surface-card p-6">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <TrendingUp className="h-4 w-4 text-brand" /> Trending stories
              </p>
              <ol className="mt-4 divide-y divide-border">
                {trending.map((n, i) => (
                  <li key={n.slug}>
                    <Link to="/news/$slug" params={{ slug: n.slug }} className="group flex gap-4 py-4">
                      <span className="text-2xl font-semibold text-muted-foreground/50">{i + 1}</span>
                      <span>
                        <span className="block text-sm font-medium leading-snug group-hover:text-brand">{n.title}</span>
                        <span className="mt-1 block text-xs text-muted-foreground">
                          {n.regulator} · {n.date}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        <div className="mb-8 space-y-4">
          <SearchField value={q} onChange={setQ} placeholder="Search articles…" />
          <Chips label="Category" options={[ALL, ...newsCategories]} value={cat} onChange={setCat} />
          <Chips label="Country" options={regions} value={region} onChange={setRegion} />
          <Chips label="Regulator" options={regulators} value={reg} onChange={setReg} />
        </div>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Latest</h2>
          <p className="text-sm text-muted-foreground">{list.length} articles</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <NewsCard key={a.slug} a={a} />
          ))}
          {list.length === 0 && <EmptyState title="No articles match these filters." onReset={reset} />}
        </div>
      </section>
    </>
  );
}
