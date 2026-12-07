-- Run this script in Supabase Dashboard > SQL Editor.
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  email text,
  service text not null,
  preferred_date date not null,
  preferred_time text,
  message text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;

-- Public visitors can submit booking requests only.
drop policy if exists "Anyone can submit booking requests" on public.bookings;
create policy "Anyone can submit booking requests"
on public.bookings
for insert
to anon, authenticated
with check (
  length(trim(customer_name)) between 2 and 120
  and length(trim(phone)) between 5 and 40
  and length(trim(service)) between 2 and 100
);

-- Do not create public SELECT, UPDATE or DELETE policies.
-- View/manage booking records only while signed in through the Supabase dashboard.
