create table if not exists quote_requests (
  id uuid primary key,
  created_at timestamptz not null default now(),
  city text not null,
  zip text not null,
  pipe_status text not null,
  interest text not null,
  name text not null,
  email text not null,
  phone text not null,
  notes text not null default ''
);

create index if not exists quote_requests_created_at_idx
  on quote_requests (created_at desc);
