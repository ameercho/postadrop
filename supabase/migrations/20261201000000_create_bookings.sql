-- Bookings are written only by the send-booking-confirmation edge function (service role).
-- RLS on with no policies = the public anon key cannot read or write this table.
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  service text not null check (service in ('express','standard','economy')),
  price_aed integer not null,
  from_city text not null,
  to_country text not null check (to_country in ('pakistan','india')),
  sender_name text not null,
  sender_email text not null,
  sender_phone text not null,
  sender_address text not null,
  receiver_name text not null,
  receiver_email text,
  receiver_phone text not null,
  receiver_address text not null,
  notes text,
  email_status text not null default 'pending' check (email_status in ('pending','sent','failed'))
);
alter table public.bookings enable row level security;
create index bookings_sender_email_created_idx on public.bookings (sender_email, created_at desc);
