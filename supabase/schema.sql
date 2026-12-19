-- Initial database outline for Bible Learning Partner.
-- Run only after creating a Supabase project and reviewing the schema.
-- Enable Row Level Security (RLS) on every table before storing real learner data.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role text not null default 'learner' check (role in ('teacher', 'learner')),
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  bible_reference text not null,
  supplied_bible_text text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_questions (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  question_text text not null,
  options jsonb not null,
  correct_option integer not null,
  explanation text,
  supporting_reference text not null,
  teacher_approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_enrolments (
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  learner_id uuid not null references public.profiles(id) on delete cascade,
  assigned_at timestamptz not null default now(),
  primary key (lesson_id, learner_id)
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  learner_id uuid not null references public.profiles(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  submitted_at timestamptz not null default now()
);

-- IMPORTANT SECURITY TODO:
-- Add and test RLS policies before enabling real users.
-- Teachers must access only their own lessons and assigned learners.
-- Learners must access only published lessons assigned to them and their own submissions.
-- Never expose the Supabase service-role key in frontend code.
