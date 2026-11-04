import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getAdminOverview } from "@/lib/account.functions";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Admin — CamelAML" },
      { name: "description", content: "CamelAML administration overview." },
      { property: "og:title", content: "Admin — CamelAML" },
      { property: "og:description", content: "CamelAML administration overview." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const fetchOverview = useServerFn(getAdminOverview);
  const { data, isLoading } = useQuery({ queryKey: ["admin-overview"], queryFn: () => fetchOverview() });
  return (
    <section className="container-page max-w-3xl py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Administration</h1>
      {isLoading && <p className="mt-6 text-sm text-muted-foreground">Checking permissions…</p>}
      {data && !data.authorized && (
        <div className="surface-card mt-8 p-6 text-sm">
          <p className="font-medium">You don't have access to this page.</p>
          <p className="mt-1 text-muted-foreground">Administrator permission is required.</p>
          <Link to="/account" className="mt-4 inline-block font-medium text-brand">Go to your account</Link>
        </div>
      )}
      {data?.authorized && (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {Object.entries(data.counts).map(([k, v]) => (
            <div key={k} className="surface-card p-5">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{k.replace(/([A-Z])/g, " $1")}</p>
              <p className="mt-1 text-2xl font-semibold">{v}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
