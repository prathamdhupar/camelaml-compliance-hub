import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { getMyAccount, updateMyProfile } from "@/lib/account.functions";

export const Route = createFileRoute("/_authenticated/account")({
  head: () => ({
    meta: [
      { title: "Your Account — CamelAML" },
      { name: "description", content: "Manage your CamelAML profile and account details." },
      { property: "og:title", content: "Your Account — CamelAML" },
      { property: "og:description", content: "Manage your CamelAML profile and account details." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AccountPage,
});

const inputCls = "h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-hidden focus:ring-2 focus:ring-ring";

function AccountPage() {
  const fetchAccount = useServerFn(getMyAccount);
  const save = useServerFn(updateMyProfile);
  const qc = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ["account"], queryFn: () => fetchAccount() });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setSaving(true);
    setMsg(null);
    try {
      await save({ data: {
        display_name: String(f.get("display_name") ?? ""),
        job_title: String(f.get("job_title") ?? ""),
        organisation: String(f.get("organisation") ?? ""),
      } });
      await qc.invalidateQueries({ queryKey: ["account"] });
      setMsg({ ok: true, text: "Profile saved." });
    } catch (err) {
      const text = err instanceof Error && err.message.includes("Display name") ? "Display name is required." : "Could not save your profile. Please try again.";
      setMsg({ ok: false, text });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="container-page max-w-2xl py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Your account</h1>
      {isLoading && <p className="mt-6 text-sm text-muted-foreground">Loading…</p>}
      {error && <p className="mt-6 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">Your session may have expired. Please sign in again.</p>}
      {data && (
        <>
          <div className="surface-card mt-8 grid gap-2 p-6 text-sm">
            <h2 className="text-base font-semibold">Account details</h2>
            <p><span className="text-muted-foreground">Email: </span>{data.email}</p>
            <p><span className="text-muted-foreground">Role: </span>{data.roles.includes("admin") ? "Administrator" : "Member"}</p>
            {data.profile?.created_at && (
              <p><span className="text-muted-foreground">Member since: </span>{new Date(data.profile.created_at).toLocaleDateString()}</p>
            )}
          </div>
          <form className="surface-card mt-6 grid gap-4 p-6" onSubmit={onSubmit}>
            <h2 className="text-base font-semibold">Profile</h2>
            <label className="grid gap-1.5 text-sm">Display name
              <input name="display_name" required maxLength={100} defaultValue={data.profile?.display_name ?? ""} className={inputCls} />
            </label>
            <label className="grid gap-1.5 text-sm">Job title
              <input name="job_title" maxLength={100} defaultValue={data.profile?.job_title ?? ""} className={inputCls} />
            </label>
            <label className="grid gap-1.5 text-sm">Organisation
              <input name="organisation" maxLength={150} defaultValue={data.profile?.organisation ?? ""} className={inputCls} />
            </label>
            <Button type="submit" variant="brand" disabled={saving} className="justify-self-start">{saving ? "Saving…" : "Save profile"}</Button>
            {msg && <p role="status" className={msg.ok ? "text-sm text-foreground" : "text-sm text-destructive"}>{msg.text}</p>}
          </form>
        </>
      )}
    </section>
  );
}
