import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy URL kept working; the real sign-in page lives at /auth.
export const Route = createFileRoute("/sign-in")({
  beforeLoad: () => {
    throw redirect({ to: "/auth", search: { redirect: undefined }, statusCode: 301 });
  },
});
