-- Run this in Supabase: SQL Editor → New query → paste and Run.

-- 1. Create the venues table
create table if not exists public.venues (
  id uuid primary key default gen_random_uuid(),
  address text,
  "zip_code" text,
  state text,
  city text,
  created_at timestamptz default now()
);

-- 2. Enable Row Level Security (RLS)
alter table public.venues enable row level security;

-- 3. Drop existing policies if they exist
drop policy if exists "Allow anon insert" on public.venues;
drop policy if exists "Allow anon select" on public.venues;

-- 4. Allow anon key to INSERT and SELECT
create policy "Allow anon insert"
  on public.venues for insert
  to anon
  with check (true);

create policy "Allow anon select"
  on public.venues for select
  to anon
  using (true);
