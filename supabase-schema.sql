-- Run this in Supabase SQL Editor (https://supabase.com/dashboard)
create table if not exists public.enrollments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null unique,
  email text not null,
  payment_id text,
  order_id text,
  status text not null default 'paid',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.enrollments enable row level security;

create policy "Users can view their own enrollment"
  on public.enrollments for select
  using (auth.uid() = user_id);

create policy "Users can insert their own enrollment"
  on public.enrollments for insert
  with check (auth.uid() = user_id);
