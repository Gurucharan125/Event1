-- Create events table
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  artist_name text,
  slug text unique not null,
  venue_id uuid references public.venues(id) on delete cascade,
  date date not null,
  description text,
  created_at timestamptz default now()
);

-- Enable RLS (optional, for demo allowing insert)
alter table public.events enable row level security;
create policy "Allow insert for all" on public.events for insert with check (true);
create policy "Allow select for all" on public.events for select using (true);
