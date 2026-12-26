alter table quote_requests
  add column if not exists consent_given boolean not null default true;

alter table quote_requests
  add column if not exists source_ip_hash text not null default '';

create index if not exists quote_requests_dedupe_idx
  on quote_requests (lower(email), phone, created_at desc);

alter table quote_requests enable row level security;
