create table if not exists contact_submissions (
  id bigserial primary key,
  full_name text not null,
  email text not null,
  phone text,
  inquiry_type text not null,
  message text not null,
  sms_consent boolean not null default false,
  fub_forwarded boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists contact_submissions_created_at_idx
  on contact_submissions (created_at desc);
