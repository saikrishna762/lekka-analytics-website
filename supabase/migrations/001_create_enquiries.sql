-- Lekka Analytics: Customer Enquiries Schema
-- Run this SQL in your Supabase Project -> SQL Editor

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  company text,
  business_type text,
  service_interest text,
  requirements text not null check (char_length(trim(requirements)) between 15 and 4000),
  source text not null default 'contact_form' check (source in ('contact_form', 'ai_assistant')),
  status text not null default 'new' check (status in ('new', 'reviewed', 'contacted', 'archived')),
  created_at timestamptz not null default now()
);

-- Index for querying newest enquiries in Supabase Table Editor
create index if not exists idx_enquiries_created_at
  on public.enquiries (created_at desc);

-- Lock down table with Row Level Security (RLS)
-- Public/anon clients cannot read or insert directly;
-- Only the Cloudflare Worker using SUPABASE_SERVICE_ROLE_KEY writes records.
alter table public.enquiries enable row level security;

revoke all on table public.enquiries from anon, authenticated;
grant insert, select on table public.enquiries to service_role;
