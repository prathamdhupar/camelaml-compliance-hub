import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getMyAttempts } from "@/lib/assessments.functions";

/** Shows the signed-in user's last few saved attempts for one quiz or exam. */
export function AttemptHistory({ kind, slug, refreshKey = 0 }: { kind: "quiz" | "mock"; slug: string; refreshKey?: number }) {
  const fetchAttempts = useServerFn(getMyAttempts);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["attempts", kind, slug, refreshKey],
    queryFn: () => fetchAttempts({ data: { kind, slug } }),
  });
  return (
    <div className="surface-card mt-6 p-5 text-left">
      <p className="text-sm font-semibold">Your saved attempts</p>
      {isLoading && <p className="mt-2 text-sm text-muted-foreground">Loading your history…</p>}
      {isError && <p className="mt-2 text-sm text-destructive">Couldn't load your attempt history.</p>}
      {data && data.length === 0 && <p className="mt-2 text-sm text-muted-foreground">No attempts yet.</p>}
      {data && data.length > 0 && (
        <ul className="mt-3 divide-y divide-border text-sm">
          {data.map((a) => (
            <li key={a.id} className="flex justify-between py-2">
              <span className="text-muted-foreground">{new Date(a.completed_at).toLocaleString()}</span>
              <span className="font-medium">
                {a.score}/{a.total} · {Math.round((a.score / a.total) * 100)}%
                {a.duration_secs != null && <span className="text-muted-foreground"> · {Math.ceil(a.duration_secs / 60)} min</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
