-- ===== Enums =====
create type public.app_role as enum ('admin', 'user');
create type public.article_status as enum ('FETCHED','DRAFT','PENDING_REVIEW','PUBLISHED','REJECTED');
create type public.content_level as enum ('Foundation','Intermediate','Advanced');

-- ===== Shared helpers =====
create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end; $$;

-- ===== Profiles =====
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (char_length(display_name) <= 100),
  job_title text check (char_length(job_title) <= 120),
  organisation text check (char_length(organisation) <= 160),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "Users read own profile" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "Users insert own profile" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create trigger profiles_updated before update on public.profiles for each row execute function public.set_updated_at();

-- ===== Roles =====
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "Users read own roles" on public.user_roles for select to authenticated using (auth.uid() = user_id);
create policy "Admins read all roles" on public.user_roles for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "Admins manage roles" on public.user_roles for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
grant insert, update, delete on public.user_roles to authenticated;

-- New users: profile + ordinary 'user' role (never admin)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, left(coalesce(new.raw_user_meta_data->>'display_name', new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)), 100))
  on conflict (id) do nothing;
  insert into public.user_roles (user_id, role) values (new.id, 'user') on conflict do nothing;
  return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ===== News sources =====
create table public.news_sources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  url text not null unique,
  feed_url text,
  region text,
  regulator text,
  is_active boolean not null default true,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.news_sources to authenticated;
grant all on public.news_sources to service_role;
alter table public.news_sources enable row level security;
create policy "Admins manage news sources" on public.news_sources for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create trigger news_sources_updated before update on public.news_sources for each row execute function public.set_updated_at();

-- ===== Collected news items (raw, admin-only) =====
create table public.news_items (
  id uuid primary key default gen_random_uuid(),
  source_id uuid references public.news_sources(id) on delete set null,
  headline text not null,
  source_url text not null unique,
  source_name text,
  published_at timestamptz,
  summary text,
  category text,
  status public.article_status not null default 'FETCHED',
  fetched_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.news_items to authenticated;
grant all on public.news_items to service_role;
alter table public.news_items enable row level security;
create policy "Admins manage news items" on public.news_items for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- ===== Editorial articles =====
create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text,
  body text,
  category text,
  region text,
  regulator text,
  read_mins int,
  status public.article_status not null default 'DRAFT',
  is_ai_generated boolean not null default false,
  news_item_id uuid references public.news_items(id) on delete set null,
  author_id uuid,
  reviewed_by uuid,
  reviewed_at timestamptz,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.articles to anon;
grant select, insert, update, delete on public.articles to authenticated;
grant all on public.articles to service_role;
alter table public.articles enable row level security;
create policy "Anyone reads published articles" on public.articles for select to anon, authenticated using (status = 'PUBLISHED');
create policy "Admins manage articles" on public.articles for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create trigger articles_updated before update on public.articles for each row execute function public.set_updated_at();

create table public.article_sources (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  source_name text not null,
  source_url text not null,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  unique (article_id, source_url)
);
grant select on public.article_sources to anon;
grant select, insert, update, delete on public.article_sources to authenticated;
grant all on public.article_sources to service_role;
alter table public.article_sources enable row level security;
create policy "Anyone reads sources of published articles" on public.article_sources for select to anon, authenticated
  using (exists (select 1 from public.articles a where a.id = article_id and a.status = 'PUBLISHED'));
create policy "Admins manage article sources" on public.article_sources for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- ===== Learning =====
create table public.learning_modules (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  category text,
  level public.content_level,
  hours numeric,
  lessons jsonb not null default '[]'::jsonb,
  outcomes jsonb not null default '[]'::jsonb,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.learning_modules to anon;
grant select, insert, update, delete on public.learning_modules to authenticated;
grant all on public.learning_modules to service_role;
alter table public.learning_modules enable row level security;
create policy "Anyone reads published modules" on public.learning_modules for select to anon, authenticated using (is_published);
create policy "Admins manage modules" on public.learning_modules for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create trigger learning_modules_updated before update on public.learning_modules for each row execute function public.set_updated_at();

create table public.module_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  module_slug text not null,
  completed_lessons int[] not null default '{}',
  updated_at timestamptz not null default now(),
  unique (user_id, module_slug)
);
grant select, insert, update, delete on public.module_progress to authenticated;
grant all on public.module_progress to service_role;
alter table public.module_progress enable row level security;
create policy "Users manage own progress" on public.module_progress for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create trigger module_progress_updated before update on public.module_progress for each row execute function public.set_updated_at();

-- ===== Quizzes =====
create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  category text,
  level public.content_level,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  position int not null default 0,
  prompt text not null,
  options jsonb not null,
  correct_index int not null,
  explanation text,
  created_at timestamptz not null default now()
);
create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  quiz_slug text not null,
  score int not null check (score >= 0),
  total int not null check (total > 0),
  answers jsonb,
  completed_at timestamptz not null default now()
);

-- ===== Mock tests =====
create table public.mock_tests (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  duration_mins int,
  pass_mark int,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.mock_test_questions (
  id uuid primary key default gen_random_uuid(),
  mock_test_id uuid not null references public.mock_tests(id) on delete cascade,
  position int not null default 0,
  prompt text not null,
  options jsonb not null,
  correct_index int not null,
  explanation text,
  topic text,
  created_at timestamptz not null default now()
);
create table public.mock_test_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  mock_test_slug text not null,
  score int not null check (score >= 0),
  total int not null check (total > 0),
  duration_secs int,
  answers jsonb,
  completed_at timestamptz not null default now()
);

grant select on public.quizzes, public.mock_tests to anon;
grant select, insert, update, delete on public.quizzes, public.quiz_questions, public.mock_tests, public.mock_test_questions to authenticated;
grant select, insert on public.quiz_attempts, public.mock_test_attempts to authenticated;
grant all on public.quizzes, public.quiz_questions, public.quiz_attempts, public.mock_tests, public.mock_test_questions, public.mock_test_attempts to service_role;

alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.mock_tests enable row level security;
alter table public.mock_test_questions enable row level security;
alter table public.mock_test_attempts enable row level security;

create policy "Anyone reads published quizzes" on public.quizzes for select to anon, authenticated using (is_published);
create policy "Admins manage quizzes" on public.quizzes for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
-- Questions (with answers) are admin-only; scoring will be done server-side later
create policy "Admins manage quiz questions" on public.quiz_questions for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create policy "Users read own quiz attempts" on public.quiz_attempts for select to authenticated using (auth.uid() = user_id);
create policy "Users add own quiz attempts" on public.quiz_attempts for insert to authenticated with check (auth.uid() = user_id);
create policy "Admins read quiz attempts" on public.quiz_attempts for select to authenticated using (public.has_role(auth.uid(),'admin'));

create policy "Anyone reads published mock tests" on public.mock_tests for select to anon, authenticated using (is_published);
create policy "Admins manage mock tests" on public.mock_tests for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create policy "Admins manage mock questions" on public.mock_test_questions for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create policy "Users read own mock attempts" on public.mock_test_attempts for select to authenticated using (auth.uid() = user_id);
create policy "Users add own mock attempts" on public.mock_test_attempts for insert to authenticated with check (auth.uid() = user_id);
create policy "Admins read mock attempts" on public.mock_test_attempts for select to authenticated using (public.has_role(auth.uid(),'admin'));

create trigger quizzes_updated before update on public.quizzes for each row execute function public.set_updated_at();
create trigger mock_tests_updated before update on public.mock_tests for each row execute function public.set_updated_at();

-- ===== Activity log =====
create table public.user_activity (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  activity_type text not null check (activity_type in ('lesson_completed','quiz_completed','mock_test_completed','case_study_completed','article_read','bookmark_added')),
  reference_slug text,
  metadata jsonb,
  created_at timestamptz not null default now()
);
grant select, insert on public.user_activity to authenticated;
grant all on public.user_activity to service_role;
alter table public.user_activity enable row level security;
create policy "Users read own activity" on public.user_activity for select to authenticated using (auth.uid() = user_id);
create policy "Users add own activity" on public.user_activity for insert to authenticated with check (auth.uid() = user_id);

create index on public.articles (status, published_at desc);
create index on public.quiz_attempts (user_id, completed_at desc);
create index on public.mock_test_attempts (user_id, completed_at desc);
create index on public.user_activity (user_id, created_at desc);