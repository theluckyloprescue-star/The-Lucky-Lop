-- =====================================================================
-- Rainbow Bridge memorials
--
-- How it works:
--   1. Stripe tells the stripe-webhook function that a £5 payment
--      succeeded. That function creates a row here with
--      status = 'awaiting_details'.
--   2. The person fills in the memorial form. The memorial-form function
--      checks everything, stores the photo and sets status = 'published'.
--   3. The public Rainbow Bridge page reads published memorials only.
--
-- Public visitors (the "anon" role) can read published memorials and
-- nothing else. They cannot insert, change or delete anything. All
-- writes happen in the Edge Functions, which use the service role key
-- (kept in Supabase secrets, never on the website).
--
-- To remove a memorial: Table Editor > memorials > find the row >
-- set status to 'removed'. See RAINBOW-BRIDGE-SETUP.md.
-- =====================================================================

-- ---------------------------------------------------------------------
-- memorials
-- ---------------------------------------------------------------------
create table public.memorials (
  id                    uuid primary key default gen_random_uuid(),

  -- payment (private; never shown on the website)
  stripe_session_id     text not null unique,
  stripe_payment_intent text,
  amount_total          integer not null check (amount_total = 500),
  currency              text not null check (currency = 'gbp'),
  payment_status        text not null check (payment_status = 'paid'),
  customer_email        text,
  continue_token        text not null unique check (char_length(continue_token) >= 32),

  -- the memorial itself
  status                text not null default 'awaiting_details'
                        check (status in ('awaiting_details', 'published', 'hidden', 'removed')),
  rabbit_name           text check (char_length(rabbit_name) between 1 and 60),
  date_of_birth         date,
  date_of_passing       date,
  tribute               text check (char_length(tribute) <= 500),
  photo_path            text check (photo_path ~ '^[0-9a-f-]{36}\.(jpg|png|webp)$'),
  report_count          integer not null default 0,
  removed_reason        text,

  created_at            timestamptz not null default now(),
  published_at          timestamptz,

  constraint memorial_dates_in_order
    check (date_of_birth is null or date_of_passing is null or date_of_birth <= date_of_passing),
  constraint published_memorial_is_complete
    check (status <> 'published' or (rabbit_name is not null and photo_path is not null and published_at is not null))
);

comment on table public.memorials is
  'Rainbow Bridge memorials. To remove one, set status to ''removed''. Public visitors only see status = ''published''.';
comment on column public.memorials.status is
  'awaiting_details = paid, form not filled in yet; published = on the website; hidden = hidden automatically after reports, waiting for you to check; removed = taken down by you.';
comment on column public.memorials.continue_token is
  'Private link code. The person can finish their memorial at https://theluckylop.co.uk/rainbow-bridge/create?token=<this value>';

create index memorials_published_idx on public.memorials (published_at desc) where status = 'published';

alter table public.memorials enable row level security;

-- Supabase exposes new tables to the website roles by default, so take
-- everything away first and then give back only what is needed.
revoke all on public.memorials from anon, authenticated;

-- Public visitors may read these columns, and only of published memorials.
grant select (id, rabbit_name, date_of_birth, date_of_passing, tribute, photo_path, published_at)
  on public.memorials to anon, authenticated;

create policy "Anyone can read published memorials"
  on public.memorials for select
  to anon, authenticated
  using (status = 'published');

-- ---------------------------------------------------------------------
-- Stripe webhook events already processed (stops duplicates)
-- ---------------------------------------------------------------------
create table public.stripe_events (
  id          text primary key,          -- Stripe event id, e.g. evt_...
  type        text not null,
  received_at timestamptz not null default now()
);
alter table public.stripe_events enable row level security;
revoke all on public.stripe_events from anon, authenticated;

-- ---------------------------------------------------------------------
-- Reports from visitors
-- ---------------------------------------------------------------------
create table public.memorial_reports (
  id            bigint generated always as identity primary key,
  memorial_id   uuid not null references public.memorials (id) on delete cascade,
  reason        text check (char_length(reason) <= 500),
  reporter_hash text not null,           -- one-way hash of the reporter's IP address
  created_at    timestamptz not null default now(),
  unique (memorial_id, reporter_hash)
);
alter table public.memorial_reports enable row level security;
revoke all on public.memorial_reports from anon, authenticated;

-- ---------------------------------------------------------------------
-- Rate limiting (used by the Edge Functions)
-- ---------------------------------------------------------------------
create table public.rate_limits (
  bucket       text not null,            -- e.g. 'checkout:<hashed ip>'
  window_start timestamptz not null,
  hits         integer not null default 0,
  primary key (bucket, window_start)
);
alter table public.rate_limits enable row level security;
revoke all on public.rate_limits from anon, authenticated;

-- Counts one hit and returns true while the caller is under the limit.
create or replace function public.rate_limit_hit(p_bucket text, p_limit integer, p_window_seconds integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  w timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  n integer;
begin
  insert into public.rate_limits (bucket, window_start, hits)
  values (p_bucket, w, 1)
  on conflict (bucket, window_start) do update set hits = public.rate_limits.hits + 1
  returning hits into n;

  -- tidy up old counters now and then
  if random() < 0.02 then
    delete from public.rate_limits where window_start < now() - interval '2 days';
  end if;

  return n <= p_limit;
end;
$$;

-- Records a report once per visitor, and hides the memorial automatically
-- once p_threshold different visitors have reported it. Returns the
-- memorial's status afterwards.
create or replace function public.report_memorial(p_memorial uuid, p_reporter_hash text, p_reason text, p_threshold integer)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  n integer;
  s text;
begin
  select status into s from public.memorials where id = p_memorial for update;
  if s is null or s <> 'published' then
    return coalesce(s, 'not_found');
  end if;

  insert into public.memorial_reports (memorial_id, reporter_hash, reason)
  values (p_memorial, p_reporter_hash, left(p_reason, 500))
  on conflict (memorial_id, reporter_hash) do nothing;

  select count(*) into n from public.memorial_reports where memorial_id = p_memorial;

  update public.memorials
     set report_count = n,
         status = case when n >= p_threshold then 'hidden' else status end
   where id = p_memorial
  returning status into s;

  return s;
end;
$$;

-- Only the Edge Functions (service role) may call these.
revoke execute on function public.rate_limit_hit(text, integer, integer) from public, anon, authenticated;
revoke execute on function public.report_memorial(uuid, text, text, integer) from public, anon, authenticated;
grant execute on function public.rate_limit_hit(text, integer, integer) to service_role;
grant execute on function public.report_memorial(uuid, text, text, integer) to service_role;

-- ---------------------------------------------------------------------
-- Photo storage
-- Public bucket: anyone can view a photo if they know its address (the
-- website shows them). No storage policies are added, so visitors
-- cannot upload, list, change or delete files. Uploads happen only in
-- the memorial-form function. The bucket itself also refuses anything
-- that isn't a JPEG, PNG or WebP image under 5 MB.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('memorial-photos', 'memorial-photos', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
