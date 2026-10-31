import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CaseCard, DemoBadge, MockTestCard, ModuleCard, NewsCard, SectionHeader } from "@/components/site/blocks";
import { QuizPreview } from "@/components/site/QuizPreview";
import { caseStudies, mockTests, modules, news, quizzes, regulatoryUpdates } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CamelAML — Understand Financial Crime. Stay Ahead of Compliance." },
      {
        name: "description",
        content: "AML news, KYC learning modules, quizzes, mock tests and case studies for financial crime compliance professionals.",
      },
      { property: "og:title", content: "CamelAML — Stay Compliant. Stay Informed. Stay Ahead." },
      { property: "og:description", content: "The learning and intelligence platform for AML/KYC professionals." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-glow relative overflow-hidden">
        <div className="container-page grid items-center gap-14 pb-20 pt-16 md:pt-24 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="eyebrow">Stay Compliant. Stay Informed. Stay Ahead.</p>
            <h1 className="mt-5 text-[44px] font-semibold leading-[1.02] md:text-7xl">
              Understand Financial Crime.{" "}
              <span className="text-muted-foreground">Stay Ahead of Compliance.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              CamelAML brings regulatory developments, typology analysis and structured AML/KYC training together
              in one place, so analysts, investigators and MLROs can think like experienced practitioners.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="pill" size="xl">
                <Link to="/news">
                  Explore AML News <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="pill-outline" size="xl">
                <Link to="/learning">Start Learning</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="surface-card p-6 shadow-lift md:p-7">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Compliance Briefing</p>
                <DemoBadge />
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  ["6", "Regulatory updates"],
                  ["14", "Typologies covered"],
                  ["69", "Lessons"],
                ].map(([n, l]) => (
                  <div key={l} className="rounded-xl bg-muted p-3">
                    <p className="text-2xl font-semibold tracking-tight">{n}</p>
                    <p className="mt-1 text-[11px] leading-tight text-muted-foreground">{l}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-6 divide-y divide-border">
                {regulatoryUpdates.slice(0, 3).map((u) => (
                  <li key={u.title} className="flex items-start gap-3 py-3">
                    <span className="mt-0.5 shrink-0 rounded-md bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand">
                      {u.body}
                    </span>
                    <span className="text-sm leading-snug">{u.title}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="surface-card absolute -bottom-6 -left-4 hidden items-center gap-3 px-4 py-3 md:flex">
              <ShieldCheck className="h-5 w-5 text-success" />
              <div>
                <p className="text-sm font-semibold">Risk-based approach</p>
                <p className="text-xs text-muted-foreground">Aligned to FATF Recommendations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News */}
      <section className="container-page py-16">
        <SectionHeader eyebrow="Latest AML News" title="What compliance teams are reading." to="/news" cta="All news" />
        <div className="grid gap-5 md:grid-cols-3 md:grid-rows-2">
          {news[0] && <NewsCard a={news[0]} featured />}
          {news.slice(1, 5).map((a) => (
            <NewsCard key={a.slug} a={a} />
          ))}
        </div>
      </section>

      {/* Regulatory updates */}
      <section className="container-page py-16">
        <div className="surface-card overflow-hidden">
          <div className="grid lg:grid-cols-[1fr_1.6fr]">
            <div className="border-b border-border bg-muted/50 p-8 lg:border-b-0 lg:border-r md:p-10">
              <p className="eyebrow">Trending Regulatory Updates</p>
              <h2 className="mt-3 text-3xl font-semibold">The rulebook, tracked.</h2>
              <p className="mt-3 text-muted-foreground">
                Guidance, consultations and circulars from standard-setters and regulators, summarised for
                practitioners.
              </p>
              <div className="mt-6">
                <DemoBadge />
              </div>
            </div>
            <ul className="divide-y divide-border">
              {regulatoryUpdates.map((u) => (
                <li key={u.title} className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-4 px-6 py-5 md:grid-cols-[6rem_minmax(0,1fr)_auto] md:px-8">
                  <span className="text-sm font-semibold">{u.body}</span>
                  <span className="min-w-0 text-[15px]">{u.title}</span>
                  <span className="col-start-2 flex gap-3 text-xs text-muted-foreground md:col-start-auto">
                    <span className="rounded-full border border-border px-2 py-0.5">{u.status}</span>
                    <span className="py-0.5">{u.date}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Learning */}
      <section className="container-page py-16">
        <SectionHeader
          eyebrow="Popular Learning Modules"
          title="Structured paths, from foundations to investigations."
          to="/learning"
          cta="Browse modules"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m, i) => (
            <ModuleCard key={m.slug} m={m} index={i} />
          ))}
        </div>
      </section>

      {/* Quiz */}
      <section className="container-page py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow">Test Your AML Knowledge</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-[40px] md:leading-[1.1]">
              Sharpen your judgement, one scenario at a time.
            </h2>
            <p className="mt-4 text-[17px] text-muted-foreground">
              Short, scenario-based quizzes with explanations after every answer.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {quizzes.map((q) => (
                <Link
                  key={q.slug}
                  to="/quizzes"
                  className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm transition-colors hover:bg-muted"
                >
                  {q.title}
                </Link>
              ))}
            </div>
          </div>
          <QuizPreview />
        </div>
      </section>

      {/* Mock tests */}
      <section className="container-page py-16">
        <SectionHeader
          eyebrow="Featured Mock Tests"
          title="Rehearse under exam conditions."
          to="/mock-tests"
          cta="All mock tests"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {mockTests.map((t) => (
            <MockTestCard key={t.slug} t={t} />
          ))}
        </div>
      </section>

      {/* Case studies */}
      <section className="container-page py-16">
        <SectionHeader
          eyebrow="AML Case Studies"
          title="Learn from how schemes were built, and how they unravelled."
          to="/case-studies"
          cta="All case studies"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {caseStudies.map((c) => (
            <CaseCard key={c.slug} c={c} />
          ))}
        </div>
      </section>
    </>
  );
}
