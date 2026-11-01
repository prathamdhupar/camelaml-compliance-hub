import { createFileRoute, notFound } from "@tanstack/react-router";
import { BackLink, DemoBadge, DetailNotFound, NewsCard } from "@/components/site/blocks";
import { news } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/news/$slug")({
  loader: ({ params }) => {
    const article = news.find((n) => n.slug === params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) =>
    loaderData ? pageMeta(loaderData.title, loaderData.summary) : { meta: [{ title: "Article unavailable — CamelAML" }, { name: "robots", content: "noindex" }] },
  component: ArticlePage,
  notFoundComponent: () => <DetailNotFound what="article" to="/news" label="Back to AML News" />,
  errorComponent: () => <DetailNotFound what="article" to="/news" label="Back to AML News" />,
});

function ArticlePage() {
  const a = Route.useLoaderData();
  const related = news.filter((n) => n.slug !== a.slug && n.category === a.category).concat(news.filter((n) => n.slug !== a.slug)).slice(0, 3);
  return (
    <>
      <article className="container-page max-w-3xl pb-10 pt-12 md:pt-16">
        <BackLink to="/news" label="AML News" />
        <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-medium text-brand">{a.category}</span>
          <span>{a.region}</span>·<span>{a.regulator}</span>
          <DemoBadge />
        </div>
        <h1 className="mt-5 text-4xl font-semibold leading-[1.08] md:text-5xl">{a.title}</h1>
        <p className="mt-5 text-xl text-muted-foreground">{a.summary}</p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-1 border-y border-border py-4 text-sm text-muted-foreground">
          <span>
            Source: <span className="text-foreground">{a.source}</span>
          </span>
          <span>Published {a.date}</span>
          <span>{a.readMins} min read</span>
        </div>
        <div className="mt-8 space-y-5 text-[17px] leading-relaxed">
          {a.body.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <p className="mt-10 rounded-xl bg-muted p-4 text-xs text-muted-foreground">
          This is a fictional demonstration article written for illustration. It does not report real events and is not legal advice.
        </p>
      </article>
      <section className="container-page">
        <h2 className="mb-5 text-xl font-semibold">Related reading</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {related.map((r) => (
            <NewsCard key={r.slug} a={r} />
          ))}
        </div>
      </section>
    </>
  );
}
