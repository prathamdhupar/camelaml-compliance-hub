import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BackLink, DetailNotFound } from "@/components/site/blocks";
import { topics } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/knowledge-centre/$slug")({
  loader: ({ params }) => {
    const t = topics.find((x) => x.slug === params.slug);
    if (!t) throw notFound();
    return t;
  },
  head: ({ loaderData }) =>
    loaderData ? pageMeta(loaderData.term, loaderData.def) : { meta: [{ title: "Topic unavailable — CamelAML" }, { name: "robots", content: "noindex" }] },
  component: TopicPage,
  notFoundComponent: () => <DetailNotFound what="topic" to="/knowledge-centre" label="Back to Knowledge Centre" />,
  errorComponent: () => <DetailNotFound what="topic" to="/knowledge-centre" label="Back to Knowledge Centre" />,
});

function TopicPage() {
  const t = Route.useLoaderData();
  const related = topics.filter((x) => t.related.includes(x.slug));
  return (
    <div className="container-page max-w-3xl pb-10 pt-12 md:pt-16">
      <BackLink to="/knowledge-centre" label="Knowledge Centre" />
      <p className="eyebrow mt-8">{t.category}</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-5xl">{t.term}</h1>
      <div className="surface-card mt-8 p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Definition</p>
        <p className="mt-2 text-lg">{t.def}</p>
      </div>
      <h2 className="mt-10 text-xl font-semibold">Explanation</h2>
      <div className="mt-3 space-y-4 text-[17px] leading-relaxed text-muted-foreground">
        {t.explanation.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <h2 className="mt-10 text-xl font-semibold">Example</h2>
      <p className="mt-3 rounded-xl border-l-2 border-brand bg-brand-soft p-4 text-[15px]">{t.example}</p>
      {related.length > 0 && (
        <>
          <h2 className="mt-10 text-xl font-semibold">Related topics</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {related.map((r) => (
              <Link key={r.slug} to="/knowledge-centre/$slug" params={{ slug: r.slug }} className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm transition-colors hover:bg-muted">
                {r.term}
              </Link>
            ))}
          </div>
        </>
      )}
      <p className="mt-12 text-xs text-muted-foreground">Educational summary only. Always refer to the primary legal and regulatory texts.</p>
    </div>
  );
}
