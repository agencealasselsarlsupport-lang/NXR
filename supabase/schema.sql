-- Safe re-runnable Supabase schema for NADIR X RAYU
create extension if not exists pgcrypto;

create table if not exists public.authorized_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (display_name in ('NADIR', 'RAYU')),
  created_at timestamptz not null default now()
);

create table if not exists public.private_rooms (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null default 'nadir-x-rayu',
  title text not null default 'NADIR X RAYU',
  created_at timestamptz not null default now()
);

alter table public.authorized_users enable row level security;
alter table public.private_rooms enable row level security;

drop policy if exists "authorized users can read allowlist" on public.authorized_users;
create policy "authorized users can read allowlist"
on public.authorized_users
for select
using (auth.uid() = user_id);

drop policy if exists "authorized users can read private rooms" on public.private_rooms;
create policy "authorized users can read private rooms"
on public.private_rooms
for select
using (exists (select 1 from public.authorized_users au where au.user_id = auth.uid()));
