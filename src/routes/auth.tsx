import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/SiteHeader";
import { supabase } from "@/integrations/supabase/client";

type Mode = "signin" | "signup" | "forgot";

export const Route = createFileRoute("/auth")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string } => {
    const r = s["redirect"];
    return typeof r === "string" && r.startsWith("/") && !r.startsWith("//") ? { redirect: r } : {};
  },
  head: () => ({
    meta: [
      { title: "Sign In or Create Account — CamelAML" },
      { name: "description", content: "Sign in to CamelAML or create a free account to track your AML learning." },
      { property: "og:title", content: "Sign In — CamelAML" },
      { property: "og:description", content: "Sign in to CamelAML or create a free account to track your AML learning." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

const emailSchema = z.string().trim().email("Enter a valid email address").max(255);
const passwordSchema = z.string().min(8, "Password must be at least 8 characters").max(72);

const inputCls = "h-11 rounded-xl border border-input bg-background px-4 text-sm outline-hidden focus:ring-2 focus:ring-ring";

function friendly(msg: string) {
  if (/invalid login credentials/i.test(msg)) return "Incorrect email or password.";
  if (/email not confirmed/i.test(msg)) return "Please confirm your email first — check your inbox for the link.";
  if (/already registered/i.test(msg)) return "An account with this email already exists. Try signing in.";
  if (/rate limit/i.test(msg)) return "Too many attempts. Please wait a few minutes and try again.";
  if (/pwned|leaked|weak/i.test(msg)) return "This password is too common or has appeared in a data breach. Choose another.";
  return msg;
}

function AuthPage() {
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) navigate({ to: redirect ?? "/account", replace: true });
    });
  }, [navigate, redirect]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    const f = new FormData(e.currentTarget);
    const email = emailSchema.safeParse(f.get("email"));
    if (!email.success) return setError(email.error.issues[0]?.message ?? "Invalid email");
    setLoading(true);
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email.data, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setNotice("If an account exists for that email, a reset link is on its way.");
        return;
      }
      const pw = passwordSchema.safeParse(f.get("password"));
      if (!pw.success) return setError(pw.error.issues[0]?.message ?? "Invalid password");
      if (mode === "signup") {
        const name = String(f.get("name") ?? "").trim().slice(0, 100);
        if (!name) return setError("Enter your name");
        const { data, error } = await supabase.auth.signUp({
          email: email.data,
          password: pw.data,
          options: { emailRedirectTo: window.location.origin, data: { display_name: name } },
        });
        if (error) throw error;
        if (data.session) navigate({ to: redirect ?? "/account", replace: true });
        else setNotice("Check your email to confirm your account, then sign in.");
        return;
      }
      const { error } = await supabase.auth.signInWithPassword({ email: email.data, password: pw.data });
      if (error) throw error;
      navigate({ to: redirect ?? "/account", replace: true });
    } catch (err) {
      setError(friendly(err instanceof Error ? err.message : "Something went wrong"));
    } finally {
      setLoading(false);
    }
  }

  const title = mode === "signin" ? "Sign in" : mode === "signup" ? "Create your account" : "Reset password";
  return (
    <section className="hero-glow">
      <div className="container-page grid min-h-[70vh] place-items-center py-16">
        <div className="surface-card w-full max-w-sm p-8 shadow-lift">
          <Logo />
          <h1 className="mt-8 text-2xl font-semibold">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {mode === "forgot" ? "We'll email you a link to choose a new password." : "Track progress across modules and mock tests."}
          </p>
          {redirect && mode === "signin" && (
            <p className="mt-4 rounded-xl bg-muted p-3 text-xs text-muted-foreground">Please sign in to continue.</p>
          )}
          <form key={mode} className="mt-6 grid gap-3" onSubmit={onSubmit} noValidate>
            {mode === "signup" && <input name="name" placeholder="Full name" autoComplete="name" maxLength={100} className={inputCls} />}
            <input name="email" type="email" placeholder="Email" autoComplete="email" className={inputCls} />
            {mode !== "forgot" && (
              <input name="password" type="password" placeholder="Password" autoComplete={mode === "signup" ? "new-password" : "current-password"} className={inputCls} />
            )}
            <Button type="submit" variant="brand" size="xl" className="mt-2" disabled={loading}>
              {loading ? "Please wait…" : mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}
            </Button>
          </form>
          {error && <p role="alert" className="mt-4 rounded-xl bg-destructive/10 p-3 text-xs text-destructive">{error}</p>}
          {notice && <p role="status" className="animate-page-in mt-4 rounded-xl bg-muted p-3 text-xs text-foreground">{notice}</p>}
          <div className="mt-6 flex flex-col gap-2 text-sm text-muted-foreground">
            {mode === "signin" && (
              <>
                <button type="button" className="text-left hover:text-foreground" onClick={() => setMode("forgot")}>Forgot password?</button>
                <span>New to CamelAML? <button type="button" className="font-medium text-brand" onClick={() => setMode("signup")}>Create an account</button></span>
              </>
            )}
            {mode !== "signin" && (
              <span>Already have an account? <button type="button" className="font-medium text-brand" onClick={() => setMode("signin")}>Sign in</button></span>
            )}
            <Link to="/" className="text-xs hover:text-foreground">← Back to home</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
