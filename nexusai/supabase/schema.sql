-- ============================================================
--  NexusAI — Supabase Schema
--  Run this SQL in your Supabase project:
--  Dashboard → SQL Editor → New Query → paste this → Run
-- ============================================================

-- 1. Profiles table
--    Mirrors auth.users; auto-populated via trigger on signup.
--    Use the user's Supabase Auth UUID as the primary key.

create table if not exists public.profiles (
  id         uuid references auth.users on delete cascade primary key,
  full_name  text,
  email      text,
  avatar_url text,
  created_at timestamptz default now() not null
);

-- 2. Enable Row Level Security
alter table public.profiles enable row level security;

-- 3. RLS Policies
--    Users can only read / update their own row.

-- Allow reading own profile
create policy "Users can view own profile"
  on public.profiles
  for select
  using (auth.uid() = id);

-- Allow inserting own profile (needed if trigger ever fails)
create policy "Users can insert own profile"
  on public.profiles
  for insert
  with check (auth.uid() = id);

-- Allow updating own profile
create policy "Users can update own profile"
  on public.profiles
  for update
  using (auth.uid() = id);

-- 4. Auto-create profile on new user signup (trigger)
--    Reads full_name from user_metadata set during signUp().

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    new.email
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- Attach the trigger to auth.users
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
