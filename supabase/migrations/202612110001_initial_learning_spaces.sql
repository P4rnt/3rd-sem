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
