import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getMyAccount = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId, claims } = context;
    const [{ data: profile }, { data: roles }] = await Promise.all([
      supabase.from("profiles").select("display_name, job_title, organisation, created_at").eq("id", userId).maybeSingle(),
      supabase.from("user_roles").select("role").eq("user_id", userId),
    ]);
    return {
      userId,
      email: (claims as { email?: string }).email ?? null,
      profile: profile ?? null,
      roles: (roles ?? []).map((r) => r.role as string),
    };
  });

const profileSchema = z.object({
  display_name: z.string().trim().min(1, "Display name is required").max(100),
  job_title: z.string().trim().max(100),
  organisation: z.string().trim().max(150),
});

export const updateMyProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => profileSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { error } = await supabase.from("profiles").upsert({
      id: userId,
      display_name: data.display_name,
      job_title: data.job_title || null,
      organisation: data.organisation || null,
    });
    if (error) throw new Error("Could not save your profile. Please try again.");
    return { ok: true };
  });

/** Server-side admin check: throws for non-admins, so admin data never reaches them. */
export const getAdminOverview = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data: isAdmin } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (!isAdmin) return { authorized: false as const };
    const count = async (t: "articles" | "quizzes" | "mock_tests" | "learning_modules" | "quiz_attempts") =>
      (await supabase.from(t).select("id", { count: "exact", head: true })).count ?? 0;
    return {
      authorized: true as const,
      counts: {
        articles: await count("articles"),
        quizzes: await count("quizzes"),
        mockTests: await count("mock_tests"),
        modules: await count("learning_modules"),
        quizAttempts: await count("quiz_attempts"),
      },
    };
  });
