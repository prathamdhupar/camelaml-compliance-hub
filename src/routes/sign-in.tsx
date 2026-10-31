import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/sign-in")({
  head: () => ({
    meta: [
      { title: "Sign In — CamelAML" },
      { name: "description", content: "Sign in to CamelAML to track your AML learning progress." },
      { property: "og:title", content: "Sign In — CamelAML" },
      { property: "og:description", content: "Sign in to CamelAML to track your AML learning progress." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignInPage,
});

function SignInPage() {
  const [sent, setSent] = useState(false);
  return (
    <section className="hero-glow">
      <div className="container-page grid min-h-[70vh] place-items-center py-16">
        <div className="surface-card w-full max-w-sm p-8 shadow-lift">
          <Logo />
          <h1 className="mt-8 text-2xl font-semibold">Sign in</h1>
          <p className="mt-1 text-sm text-muted-foreground">Track progress across modules and mock tests.</p>
          <form className="mt-6 grid gap-3" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <input required type="email" placeholder="Work email" className="h-11 rounded-xl border border-input bg-background px-4 text-sm outline-hidden focus:ring-2 focus:ring-ring" />
            <input required type="password" placeholder="Password" className="h-11 rounded-xl border border-input bg-background px-4 text-sm outline-hidden focus:ring-2 focus:ring-ring" />
            <Button type="submit" variant="brand" size="xl" className="mt-2">Continue</Button>
          </form>
          {sent && (
            <p className="animate-page-in mt-4 rounded-xl bg-muted p-3 text-xs text-muted-foreground">
              Accounts aren't enabled yet — sign-in will work once the backend is connected. Nothing was submitted.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
