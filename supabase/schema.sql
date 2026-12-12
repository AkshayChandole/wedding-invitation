-- ============================================================
-- Royal Peshwai wedding site – Supabase schema + Row Level Security
-- Run this once in Supabase → SQL Editor.
-- No service-role key is needed anywhere in the app.
-- ============================================================

-- 1) Admins: only these emails can manage the site.
create table if not exists public.admins (
  email text primary key
);
alter table public.admins enable row level security;

-- Signed-in users may only see their own row (used to check admin status)
create policy "admins read own row" on public.admins
  for select to authenticated
  using (email = (auth.jwt() ->> 'email'));

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where email = (auth.jwt() ->> 'email'));
$$;

-- 2) RSVPs: anyone may submit (insert only); only admins can read.
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 120),
  phone text not null check (char_length(phone) between 7 and 20),
  guests int not null check (guests between 1 and 20),
  events text[] not null default '{}',
  message text check (char_length(message) <= 600)
);
alter table public.rsvps enable row level security;
create policy "anyone can submit rsvp" on public.rsvps
  for insert to anon, authenticated with check (true);
create policy "admins read rsvps" on public.rsvps
  for select to authenticated using (public.is_admin());
create policy "admins delete rsvps" on public.rsvps
  for delete to authenticated using (public.is_admin());

-- 3) Events: public read, admin write. `id` matches ids in wedding-config.ts (haldi / wedding / reception)
create table if not exists public.events (
  id text primary key,
  title text,
  tagline text,
  date date,
  time_text text,
  note text
);
alter table public.events enable row level security;
create policy "public read events" on public.events for select using (true);
create policy "admins write events" on public.events
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 4) Site settings (venue etc.)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb
);
alter table public.site_settings enable row level security;
create policy "public read settings" on public.site_settings for select using (true);
create policy "admins write settings" on public.site_settings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 5) Gallery
create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  url text not null,
  alt text,
  width int,
  height int,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.gallery_images enable row level security;
create policy "public read gallery" on public.gallery_images for select using (true);
create policy "admins write gallery" on public.gallery_images
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 6) Storage bucket for gallery photographs (public read, admin write)
insert into storage.buckets (id, name, public) values ('gallery', 'gallery', true)
  on conflict (id) do nothing;
create policy "public read gallery files" on storage.objects
  for select using (bucket_id = 'gallery');
create policy "admins upload gallery files" on storage.objects
  for insert to authenticated with check (bucket_id = 'gallery' and public.is_admin());
create policy "admins delete gallery files" on storage.objects
  for delete to authenticated using (bucket_id = 'gallery' and public.is_admin());

-- 7) Make yourself an admin (replace the email, then create that user in Authentication → Users):
-- insert into public.admins (email) values ('you@example.com');
