import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";

/* Public reads use the publishable key; answers are never selected — questions
   come from get_*_questions which omit correct_index. */
function publicClient() {
  const url = process.env["SUPABASE_URL"]!;
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

const uiLevel = (l: string | null) => (l === "Foundation" ? "Beginner" : (l ?? "Beginner"));

export type QuizSummary = { slug: string; title: string; desc: string; topic: string; level: string; mins: number; questionCount: number };
export type MockSummary = {
  slug: string;
  title: string;
  note: string;
  difficulty: string;
  instructions: string[];
  mins: number;
  passMark: number | null;
  questions: number;
};
export type PublicQuestion = { id: string; q: string; options: string[]; topic: string | null };

/** Turns database errors into short messages that are safe to show. */
function friendly(message: string | undefined): string {
  const m = message ?? "";
  const known = [
    "Not authenticated",
    "not found or not published",
    "Invalid question id",
    "does not belong",
    "Invalid answer index",
    "Time limit exceeded",
    "already been submitted",
    "Exam session not found",
  ];
  if (known.some((k) => m.includes(k))) return m;
  console.error("assessment error:", m);
  return "Something went wrong while saving your answers. Please try again.";
}

export const listQuizzes = createServerFn({ method: "GET" }).handler(async (): Promise<QuizSummary[]> => {
  const { data, error } = await publicClient().rpc("list_published_quizzes");
  if (error) throw new Error("Couldn't load quizzes right now.");
  return (data ?? []).map((r) => ({
    slug: r.slug,
    title: r.title,
    desc: r.description ?? "",
    topic: r.category ?? "General",
    level: uiLevel(r.level),
    mins: r.est_mins ?? Math.max(1, Math.ceil(r.question_count * 1.25)),
    questionCount: r.question_count,
  }));
});

export const getQuiz = createServerFn({ method: "GET" })
  .validator((slug: unknown) => z.string().min(1).max(100).parse(slug))
  .handler(async ({ data: slug }) => {
    const sb = publicClient();
    const [{ data: list, error: e1 }, { data: qs, error: e2 }] = await Promise.all([
      sb.rpc("list_published_quizzes"),
      sb.rpc("get_quiz_questions", { _slug: slug }),
    ]);
    if (e1 || e2) throw new Error("Couldn't load this quiz right now.");
    const r = (list ?? []).find((x) => x.slug === slug);
    if (!r) throw notFound();
    const quiz: QuizSummary = {
      slug: r.slug,
      title: r.title,
      desc: r.description ?? "",
      topic: r.category ?? "General",
      level: uiLevel(r.level),
      mins: r.est_mins ?? 5,
      questionCount: r.question_count,
    };
    const questions: PublicQuestion[] = (qs ?? []).map((q) => ({ id: q.id, q: q.prompt, options: q.options as string[], topic: null }));
    return { quiz, questions };
  });

const toMock = (r: Database["public"]["Functions"]["list_published_mock_tests"]["Returns"][number]): MockSummary => ({
  slug: r.slug,
  title: r.title,
  note: r.description ?? "",
  difficulty: r.difficulty ?? "Practice",
  instructions: Array.isArray(r.instructions) ? (r.instructions as string[]) : [],
  mins: r.duration_mins ?? 30,
  passMark: r.pass_mark,
  questions: r.question_count,
});

export const listMockTests = createServerFn({ method: "GET" }).handler(async (): Promise<MockSummary[]> => {
  const { data, error } = await publicClient().rpc("list_published_mock_tests");
  if (error) throw new Error("Couldn't load examinations right now.");
  return (data ?? []).map(toMock);
});

export const getMockTest = createServerFn({ method: "GET" })
  .validator((slug: unknown) => z.string().min(1).max(100).parse(slug))
  .handler(async ({ data: slug }) => {
    const sb = publicClient();
    const [{ data: list, error: e1 }, { data: qs, error: e2 }] = await Promise.all([
      sb.rpc("list_published_mock_tests"),
      sb.rpc("get_mock_test_questions", { _slug: slug }),
    ]);
    if (e1 || e2) throw new Error("Couldn't load this examination right now.");
    const r = (list ?? []).find((x) => x.slug === slug);
    if (!r) throw notFound();
    const questions: PublicQuestion[] = (qs ?? []).map((q) => ({ id: q.id, q: q.prompt, options: q.options as string[], topic: q.topic }));
    return { test: toMock(r), questions };
  });

/* ------------------------------------------------------------- signed in */

const answersSchema = z.record(z.string(), z.number().int().min(0).max(50));

export type ReviewItem = { question_id: string; selected: number | null; correct_index: number; explanation: string | null; topic?: string | null };
export type ScoreResult = { attempt_id: string; score: number; total: number; pass_mark?: number | null; duration_secs?: number; review: ReviewItem[] };

export const submitQuiz = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input: unknown) => z.object({ slug: z.string().min(1).max(100), answers: answersSchema }).parse(input))
  .handler(async ({ data, context }): Promise<{ ok: true; result: ScoreResult } | { ok: false; error: string }> => {
    const { data: res, error } = await context.supabase.rpc("submit_quiz_attempt", { _slug: data.slug, _answers: data.answers });
    if (error) return { ok: false, error: friendly(error.message) };
    return { ok: true, result: res as unknown as ScoreResult };
  });

export const startMockTest = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((slug: unknown) => z.string().min(1).max(100).parse(slug))
  .handler(async ({ data: slug, context }): Promise<{ ok: true; sessionId: string; durationSecs: number } | { ok: false; error: string }> => {
    const { data, error } = await context.supabase.rpc("start_mock_test", { _slug: slug });
    if (error) return { ok: false, error: friendly(error.message) };
    const d = data as { session_id: string; duration_secs: number };
    return { ok: true, sessionId: d.session_id, durationSecs: d.duration_secs };
  });

export const submitMockTest = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input: unknown) => z.object({ sessionId: z.string().uuid(), answers: answersSchema }).parse(input))
  .handler(async ({ data, context }): Promise<{ ok: true; result: ScoreResult } | { ok: false; error: string }> => {
    const { data: res, error } = await context.supabase.rpc("submit_mock_test_session", { _session_id: data.sessionId, _answers: data.answers });
    if (error) return { ok: false, error: friendly(error.message) };
    return { ok: true, result: res as unknown as ScoreResult };
  });

export type AttemptRow = { id: string; score: number; total: number; completed_at: string; duration_secs: number | null };

/** The signed-in user's own attempts for one assessment (RLS limits rows to the caller). */
export const getMyAttempts = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .validator((input: unknown) => z.object({ kind: z.enum(["quiz", "mock"]), slug: z.string().min(1).max(100) }).parse(input))
  .handler(async ({ data, context }): Promise<AttemptRow[]> => {
    if (data.kind === "quiz") {
      const { data: rows } = await context.supabase
        .from("quiz_attempts")
        .select("id, score, total, completed_at")
        .eq("user_id", context.userId)
        .eq("quiz_slug", data.slug)
        .order("completed_at", { ascending: false })
        .limit(5);
      return (rows ?? []).map((r) => ({ ...r, duration_secs: null }));
    }
    const { data: rows } = await context.supabase
      .from("mock_test_attempts")
      .select("id, score, total, completed_at, duration_secs")
      .eq("user_id", context.userId)
      .eq("mock_test_slug", data.slug)
      .order("completed_at", { ascending: false })
      .limit(5);
    return rows ?? [];
  });
