import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/SiteHeader";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Choose a New Password — CamelAML" },
      { name: "description", content: "Set a new password for your CamelAML account." },
      { property: "og:title", content: "Reset Password — CamelAML" },
      { property: "og:description", content: "Set a new password for your CamelAML account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [hasSession, setHasSession] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" || session) setHasSession(true);
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      const recovery = window.location.hash.includes("type=recovery");
      setHasSession(!!session || recovery ? true : false);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const f = new FormData(e.currentTarget);
    const pw = String(f.get("password") ?? "");
    if (pw.length < 8) return setError("Password must be at least 8 characters");
    if (pw !== f.get("confirm")) return setError("Passwords do not match");
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setLoading(false);
    if (error) return setError(/session/i.test(error.message) ? "This reset link has expired. Request a new one." : error.message);
    setDone(true);
    setTimeout(() => navigate({ to: "/account" }), 1500);
  }

  const cls = "h-11 rounded-xl border border-input bg-background px-4 text-sm outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <section className="hero-glow">
      <div className="container-page grid min-h-[70vh] place-items-center py-16">
        <div className="surface-card w-full max-w-sm p-8 shadow-lift">
          <Logo />
          <h1 className="mt-8 text-2xl font-semibold">Choose a new password</h1>
          {hasSession === false ? (
            <p className="mt-4 rounded-xl bg-muted p-3 text-sm text-muted-foreground">
              This reset link is invalid or has expired. <Link to="/auth" className="font-medium text-brand">Request a new one</Link>.
            </p>
          ) : done ? (
            <p role="status" className="mt-4 rounded-xl bg-muted p-3 text-sm">Password updated. Taking you to your account…</p>
          ) : (
            <form className="mt-6 grid gap-3" onSubmit={onSubmit}>
              <input name="password" type="password" placeholder="New password" autoComplete="new-password" className={cls} />
              <input name="confirm" type="password" placeholder="Confirm new password" autoComplete="new-password" className={cls} />
              <Button type="submit" variant="brand" size="xl" className="mt-2" disabled={loading || !hasSession}>
                {loading ? "Saving…" : "Update password"}
              </Button>
              {error && <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-xs text-destructive">{error}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
