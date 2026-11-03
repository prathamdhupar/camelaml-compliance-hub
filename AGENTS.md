<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture
- Shared site chrome (header, footer, search, theme toggle) lives in src/components/site and is mounted once in __root.tsx; pages only render their content.
- All demo copy lives in src/lib/content.ts so it can later be swapped for a real data source in one place.
- Theme is a `.dark` class on <html> set by an inline head script from localStorage to avoid a flash on load.
- Backend is Lovable Cloud; schema lives in drizzle/migrations. Roles live only in user_roles and are checked via has_role(); new signups get the 'user' role, admins are granted manually — prevents privilege escalation.
- Editorial content (articles, modules, quizzes, mock tests) is publicly readable only when published; quiz/mock answers are admin-only; attempts are written only by SECURITY DEFINER submit_quiz_attempt/submit_mock_test_attempt (server scores, clients cannot insert attempts) and questions are read via get_*_questions which omit answers.
- Site still renders demo content from src/lib/content.ts; the database is not wired into pages yet (Step 3A foundation only).
