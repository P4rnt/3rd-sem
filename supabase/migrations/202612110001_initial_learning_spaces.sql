create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  preferred_language text not null default 'en' check (preferred_language in ('en','hi','mix')),
  created_at timestamptz not null default now()
);

create table if not exists public.learning_spaces (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  board text,
  programme text,
  term text,
  exam_date date,
  source_mode text not null default 'separate' check (source_mode in ('separate','combined')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.source_documents (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.learning_spaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  file_name text not null,
  mime_type text not null default 'application/pdf',
  size_bytes bigint not null check (size_bytes between 1 and 15728640),
  storage_path text,
  document_role text not null default 'syllabus' check (document_role in ('syllabus','exam_pattern','notes','other')),
  parse_state text not null default 'pending' check (parse_state in ('pending','review','approved','failed')),
  extracted_outline jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  space_id uuid not null references public.learning_spaces(id) on delete cascade,
  topic_key text not null,
  layer text not null check (layer in ('core','deep')),
  mastery smallint not null default 0 check (mastery between 0 and 100),
  next_review_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, space_id, topic_key, layer)
);

create table if not exists public.content_staff (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('author','reviewer','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.course_outlines (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.learning_spaces(id) on delete cascade,
  course_code text not null,
  official_title text not null,
  source_pages integer[] not null default '{}',
  review_state text not null default 'extracted' check (review_state in ('extracted','corrected','approved')),
  created_at timestamptz not null default now(),
  unique (space_id, course_code)
);

create table if not exists public.unit_outlines (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.course_outlines(id) on delete cascade,
  unit_code text not null,
  official_title text not null,
  source_page integer,
  official_text text not null default '',
  review_state text not null default 'extracted' check (review_state in ('extracted','corrected','approved')),
  unique (course_id, unit_code)
);

create table if not exists public.human_lessons (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null references public.unit_outlines(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  layer text not null check (layer in ('core','deep')),
  language text not null check (language in ('en','hi','mix')),
  title text not null,
  body text not null,
  source_refs jsonb not null default '[]'::jsonb check (jsonb_typeof(source_refs) = 'array'),
  authorship text not null default 'human' check (authorship = 'human'),
  author_id uuid references auth.users(id),
  reviewer_id uuid references auth.users(id),
  review_state text not null default 'draft' check (review_state in ('draft','review','approved','rejected')),
  version integer not null default 1 check (version > 0),
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  unique (unit_id, layer, language, version)
);

create table if not exists public.human_questions (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.human_lessons(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  question_type text not null,
  prompt text not null,
  options jsonb not null default '[]'::jsonb,
  answer_key jsonb not null,
  rationale text not null,
  source_refs jsonb not null default '[]'::jsonb check (jsonb_typeof(source_refs) = 'array'),
  authorship text not null default 'human' check (authorship = 'human'),
  author_id uuid references auth.users(id),
  reviewer_id uuid references auth.users(id),
  review_state text not null default 'draft' check (review_state in ('draft','review','approved','rejected')),
  approved_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.learning_spaces enable row level security;
alter table public.source_documents enable row level security;
alter table public.learning_progress enable row level security;
alter table public.content_staff enable row level security;
alter table public.course_outlines enable row level security;
alter table public.unit_outlines enable row level security;
alter table public.human_lessons enable row level security;
alter table public.human_questions enable row level security;

create policy "staff can read own role" on public.content_staff
for select to authenticated using (user_id = auth.uid());
create policy "course outline owner" on public.course_outlines
for all to authenticated
using (exists (select 1 from public.learning_spaces s where s.id = space_id and s.user_id = auth.uid()))
with check (exists (select 1 from public.learning_spaces s where s.id = space_id and s.user_id = auth.uid()));
create policy "unit outline owner" on public.unit_outlines
for all to authenticated
using (exists (select 1 from public.course_outlines c join public.learning_spaces s on s.id = c.space_id where c.id = course_id and s.user_id = auth.uid()))
with check (exists (select 1 from public.course_outlines c join public.learning_spaces s on s.id = c.space_id where c.id = course_id and s.user_id = auth.uid()));
create policy "approved lessons for owners, all for staff" on public.human_lessons
for select to authenticated
using (
  (review_state = 'approved' and exists (
    select 1 from public.unit_outlines u join public.course_outlines c on c.id = u.course_id join public.learning_spaces s on s.id = c.space_id
    where u.id = unit_id and s.user_id = auth.uid()
  ))
  or exists (select 1 from public.content_staff cs where cs.user_id = auth.uid())
);
create policy "authors manage own lesson drafts" on public.human_lessons
for all to authenticated
using (
  review_state in ('draft','review') and author_id = auth.uid()
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('author','admin'))
)
with check (
  review_state in ('draft','review') and user_id = auth.uid() and author_id = auth.uid()
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('author','admin'))
);
create policy "reviewers approve sourced lessons" on public.human_lessons
for update to authenticated
using (
  review_state in ('draft','review')
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('reviewer','admin'))
)
with check (
  review_state in ('draft','review','approved','rejected')
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('reviewer','admin'))
  and (review_state not in ('approved','rejected') or reviewer_id = auth.uid())
  and (review_state <> 'approved' or (author_id is not null and author_id <> auth.uid() and approved_at is not null and jsonb_array_length(source_refs) > 0))
);
create policy "approved questions for owners, all for staff" on public.human_questions
for select to authenticated
using (
  (review_state = 'approved' and exists (
    select 1 from public.human_lessons l
    join public.unit_outlines u on u.id = l.unit_id
    join public.course_outlines c on c.id = u.course_id
    join public.learning_spaces s on s.id = c.space_id
    where l.id = lesson_id and l.review_state = 'approved' and s.user_id = auth.uid()
  ))
  or exists (select 1 from public.content_staff cs where cs.user_id = auth.uid())
);
create policy "authors manage own question drafts" on public.human_questions
for all to authenticated
using (
  review_state in ('draft','review') and author_id = auth.uid()
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('author','admin'))
)
with check (
  review_state in ('draft','review') and user_id = auth.uid() and author_id = auth.uid()
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('author','admin'))
);
create policy "reviewers approve sourced questions" on public.human_questions
for update to authenticated
using (
  review_state in ('draft','review')
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('reviewer','admin'))
)
with check (
  review_state in ('draft','review','approved','rejected')
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('reviewer','admin'))
  and (review_state not in ('approved','rejected') or reviewer_id = auth.uid())
  and (review_state <> 'approved' or (author_id is not null and author_id <> auth.uid() and approved_at is not null and jsonb_array_length(source_refs) > 0 and exists (select 1 from public.human_lessons l where l.id = lesson_id and l.review_state = 'approved')))
);

create policy "profile owner only" on public.profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy "space owner only" on public.learning_spaces for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "source owner only" on public.source_documents
for all
using (user_id = auth.uid())
with check (
  user_id = auth.uid()
  and exists (
    select 1 from public.learning_spaces
    where learning_spaces.id = source_documents.space_id
      and learning_spaces.user_id = auth.uid()
  )
);
create policy "progress owner only" on public.learning_progress
for all
using (user_id = auth.uid())
with check (
  user_id = auth.uid()
  and exists (
    select 1 from public.learning_spaces
    where learning_spaces.id = learning_progress.space_id
      and learning_spaces.user_id = auth.uid()
  )
);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('syllabus-files', 'syllabus-files', false, 15728640, array['application/pdf'])
on conflict (id) do nothing;

create policy "private syllabus upload" on storage.objects for insert to authenticated
with check (bucket_id = 'syllabus-files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "private syllabus read" on storage.objects for select to authenticated
using (bucket_id = 'syllabus-files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "private syllabus delete" on storage.objects for delete to authenticated
using (bucket_id = 'syllabus-files' and (storage.foldername(name))[1] = auth.uid()::text);
