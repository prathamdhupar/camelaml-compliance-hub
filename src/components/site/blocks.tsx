import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Clock, FileQuestion, Globe2, Timer } from "lucide-react";
import type { ReactNode } from "react";
import type { Article } from "@/lib/content";
import { caseStudies, mockTests, modules } from "@/lib/content";

export function DemoBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Demonstration content
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  desc,
  to,
  cta,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  to?: string;
  cta?: string;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-semibold md:text-[40px] md:leading-[1.1]">{title}</h2>
        {desc && <p className="mt-3 text-[17px] text-muted-foreground">{desc}</p>}
      </div>
      {to && (
        <Link to={to} className="group inline-flex shrink-0 items-center gap-1 text-[15px] font-medium text-brand">
          {cta ?? "View all"}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export function PageHero({ eyebrow, title, desc, children }: { eyebrow: string; title: string; desc: string; children?: ReactNode }) {
  return (
    <section className="hero-glow">
      <div className="container-page pb-12 pt-16 md:pb-16 md:pt-24">
        <div className="flex items-center gap-3">
          <p className="eyebrow">{eyebrow}</p>
          <DemoBadge />
        </div>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{desc}</p>
        {children}
      </div>
    </section>
  );
}

export function NewsCard({ a, featured }: { a: Article; featured?: boolean }) {
  return (
    <article
      className={`surface-card card-hover group flex flex-col justify-between p-6 ${featured ? "md:row-span-2 md:p-8" : ""}`}
    >
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-brand-soft px-2.5 py-0.5 font-medium text-brand">{a.category}</span>
          <span className="inline-flex items-center gap-1">
            <Globe2 className="h-3 w-3" />
            {a.region}
          </span>
        </div>
        <h3 className={`mt-4 font-semibold leading-snug ${featured ? "text-2xl md:text-3xl" : "text-lg"}`}>{a.title}</h3>
        <p className={`mt-3 text-muted-foreground ${featured ? "text-base" : "line-clamp-2 text-sm"}`}>{a.summary}</p>
      </div>
      <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
        <span>{a.date}</span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {a.readMins} min read
        </span>
      </div>
    </article>
  );
}

const levelTone: Record<string, string> = {
  Beginner: "bg-success/12 text-success",
  Intermediate: "bg-brand-soft text-brand",
  Advanced: "bg-primary text-primary-foreground",
};

export function ModuleCard({ m, index }: { m: (typeof modules)[number]; index: number }) {
  return (
    <div className="surface-card card-hover flex flex-col p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${levelTone[m.level]}`}>{m.level}</span>
      </div>
      <h3 className="mt-8 text-xl font-semibold">{m.title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{m.desc}</p>
      <div className="mt-6 flex gap-4 border-t border-border pt-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <BookOpen className="h-3.5 w-3.5" />
          {m.lessons} lessons
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {m.hours} hrs
        </span>
      </div>
    </div>
  );
}

export function MockTestCard({ t }: { t: (typeof mockTests)[number] }) {
  return (
    <div className="surface-card card-hover flex flex-col p-7">
      <p className="eyebrow">{t.difficulty}</p>
      <h3 className="mt-3 text-xl font-semibold">{t.title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{t.note}</p>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-muted p-3">
          <FileQuestion className="h-4 w-4 text-muted-foreground" />
          <p className="mt-2 text-lg font-semibold">{t.questions}</p>
          <p className="text-xs text-muted-foreground">Questions</p>
        </div>
        <div className="rounded-xl bg-muted p-3">
          <Timer className="h-4 w-4 text-muted-foreground" />
          <p className="mt-2 text-lg font-semibold">{t.mins}</p>
          <p className="text-xs text-muted-foreground">Minutes</p>
        </div>
      </div>
    </div>
  );
}

export function CaseCard({ c }: { c: (typeof caseStudies)[number] }) {
  return (
    <article className="surface-card card-hover group flex flex-col p-7">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{c.region}</span>
        <span className="rounded-full border border-border px-2.5 py-0.5">{c.tag}</span>
      </div>
      <h3 className="mt-6 text-2xl font-semibold leading-tight">{c.title}</h3>
      <p className="mt-6 text-3xl font-semibold tracking-tight text-brand">{c.amount}</p>
      <p className="mt-1 text-xs text-muted-foreground">Estimated value moved</p>
      <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">Key lesson: </span>
        {c.lesson}
      </p>
    </article>
  );
}

export function ComingSoon({ what }: { what: string }) {
  return (
    <div className="mt-10 rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
      {what} will be available once accounts and content management are connected.
    </div>
  );
}
