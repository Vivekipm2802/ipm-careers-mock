-- Portal notifications (bell + phone pop-ups) and My Forms tracker.
-- Applied live on Dec 15 2026 (Supabase migration "portal_notifications_and_forms").
-- Kept here as a record. All tables are service-role only: RLS on, NO policies,
-- every read/write goes through /api routes (browser RLS reads time out on this project).
create table if not exists public.notifications (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  title text not null,
  body text,
  slug text,             -- internal portal page to open (e.g. 'myforms')
  url text,              -- external link (apply page)
  kind text not null default 'update', -- form_open | form_date | form_reminder | form_new | update
  email text,            -- null = everyone; set = only this student
  form_key text,         -- reminders: hide for students who marked this form filled / not applying
  exclude_statuses text[],
  created_by text,
  pushed_at timestamptz,
  dedupe_key text unique -- robot alerts never repeat
);
create index if not exists notifications_created_idx on public.notifications (created_at desc);
create index if not exists notifications_email_idx on public.notifications (email);

create table if not exists public.notification_seen (
  email text primary key,
  last_seen_at timestamptz not null default now()
);

create table if not exists public.push_subscriptions (
  endpoint text primary key,
  email text not null,
  created_at timestamptz not null default now(),
  user_agent text,
  last_ok_at timestamptz,
  fail_count int not null default 0
);
create index if not exists push_subscriptions_email_idx on public.push_subscriptions (email);

create table if not exists public.forms_catalog (
  key text primary key,
  institute text not null,
  program text,
  exam text,
  last_date text,
  deadline_at timestamptz,
  status text,           -- 'Open now' | 'Opening soon' | 'Closed'
  apply_url text,
  tier text not null default 'more', -- 'main' (IPM essentials) | 'more'
  sort int not null default 0,
  active boolean not null default true,
  updated_at timestamptz not null default now(),
  synced_at timestamptz
);

create table if not exists public.student_forms (
  email text not null,
  form_key text not null references public.forms_catalog(key) on delete cascade,
  status text not null check (status in ('applying','filled','not_applying')),
  app_no text,
  updated_at timestamptz not null default now(),
  primary key (email, form_key)
);
create index if not exists student_forms_form_idx on public.student_forms (form_key, status);

-- VAPID keys for phone/laptop pop-ups live here (rows vapid_public / vapid_private),
-- generated once on Dec 15 2026. Never print or export them.
create table if not exists public.app_secrets (
  name text primary key,
  value text not null,
  created_at timestamptz not null default now()
);

alter table public.notifications enable row level security;
alter table public.notification_seen enable row level security;
alter table public.push_subscriptions enable row level security;
alter table public.forms_catalog enable row level security;
alter table public.student_forms enable row level security;
alter table public.app_secrets enable row level security;
