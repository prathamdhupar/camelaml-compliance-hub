import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Compass, Scale, ShieldCheck } from "lucide-react";
import mark from "@/assets/camelaml-mark.png.asset.json";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => pageMeta("About", "CamelAML's mission: practical, rigorous AML/KYC education for financial crime compliance professionals."),
  component: AboutPage,
});

const pillars = [
  { icon: BookOpen, title: "Rigorous learning", text: "Structured paths built around how compliance work is actually done." },
  { icon: Compass, title: "Practical judgement", text: "Scenarios and investigations that train analysts to think, not memorise." },
  { icon: Scale, title: "Regulatory clarity", text: "Plain-language explanations of FATF standards and national regimes." },
  { icon: ShieldCheck, title: "Integrity first", text: "Independent, transparent and clearly labelled about what is illustrative." },
];

function AboutPage() {
  return (
    <>
      <section className="hero-glow">
        <div className="container-page max-w-4xl pb-16 pt-20 text-center md:pt-28">
          <img src={mark.url} alt="CamelAML" className="mx-auto h-20 w-20 rounded-[22px] shadow-lift" />
          <p className="eyebrow mt-8">About CamelAML</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] md:text-6xl">Master AML. Think like an analyst.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Like the camel crossing the desert, compliance professionals need endurance, instinct and the ability to read the terrain. CamelAML exists to
            build those qualities, for every analyst, investigator and MLRO protecting the financial system.
          </p>
        </div>
      </section>
      <section className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p) => (
          <div key={p.title} className="surface-card p-6">
            <p.icon className="h-6 w-6 text-brand" />
            <h3 className="mt-5 font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
          </div>
        ))}
      </section>
      <section className="container-page mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <p className="eyebrow">Our mission</p>
          <h2 className="mt-3 text-3xl font-semibold">Make financial crime expertise accessible.</h2>
        </div>
        <div className="space-y-4 text-[17px] leading-relaxed text-muted-foreground">
          <p>
            Financial crime evolves faster than most training. We combine regulatory intelligence, structured learning and hands-on investigation practice so
            professionals can stay compliant, stay informed and stay ahead.
          </p>
          <p>Our commitment is to accuracy, clarity and honesty about what is educational illustration and what is authoritative guidance.</p>
          <Button asChild variant="pill" size="xl" className="mt-2">
            <Link to="/learning">Start learning</Link>
          </Button>
        </div>
      </section>
      <section className="container-page mt-16">
        <div className="rounded-2xl border border-border bg-muted p-6 text-sm leading-relaxed text-muted-foreground md:p-8">
          <h2 className="text-base font-semibold text-foreground">Educational disclaimer</h2>
          <p className="mt-2">
            CamelAML provides educational content only. Nothing on this platform constitutes legal, regulatory, compliance or financial advice. Articles,
            case studies, customer profiles and examinations currently shown are fictional demonstration content. Mock examinations are independent practice
            and are not official papers of ACAMS, NISM or any other body. Always consult primary legislation, regulator guidance and qualified professionals
            before making compliance decisions.
          </p>
        </div>
      </section>
    </>
  );
}
