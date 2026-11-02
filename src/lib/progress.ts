import { useEffect, useState } from "react";

// Local, per-browser progress. Swap for a server store once accounts exist.
const KEY = "camelaml-progress";

type Store = Record<string, number[]>;
const read = (): Store => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
};

export function useModuleProgress(slug: string, total: number) {
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => {
    setDone(read()[slug] ?? []);
  }, [slug]);
  const toggle = (i: number) => {
    const s = read();
    const cur = new Set(s[slug] ?? []);
    if (cur.has(i)) cur.delete(i);
    else cur.add(i);
    s[slug] = [...cur];
    localStorage.setItem(KEY, JSON.stringify(s));
    setDone(s[slug]);
  };
  const pct = total ? Math.round((done.length / total) * 100) : 0;
  return { done, toggle, pct };
}
