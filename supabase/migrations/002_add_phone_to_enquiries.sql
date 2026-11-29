-- Optional contact number field for customer enquiries
alter table public.enquiries
  add column if not exists phone text;
