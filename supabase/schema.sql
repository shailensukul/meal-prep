-- ============================================================
-- Diet Tracker — Supabase Schema
-- Paste this into the Supabase SQL Editor and run it.
-- ============================================================

-- 1. Profiles — extends auth.users, stores role (his/hers) and plan state
create table if not exists public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  email         text not null,
  display_name  text,
  role          text check (role in ('his', 'hers')),
  start_weight  numeric(4,1),
  goal_weight   numeric(4,1),
  current_phase integer default 1,
  plan_start    date default current_date,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

-- 2. Weight logs — one entry per weigh-in
create table if not exists public.weight_logs (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  logged_date date not null default current_date,
  weight_kg   numeric(4,1) not null,
  week_number integer,
  notes       text,
  created_at  timestamptz default now(),
  unique (user_id, logged_date)
);

-- 3. Blood pressure logs
create table if not exists public.bp_logs (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  logged_date date not null default current_date,
  systolic    integer not null,
  diastolic   integer not null,
  week_number integer,
  notes       text,
  created_at  timestamptz default now(),
  unique (user_id, logged_date)
);

-- 4. Calorie logs — one row per day per user
create table if not exists public.calorie_logs (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.profiles(id) on delete cascade,
  log_date       date not null default current_date,
  breakfast_kcal integer default 0,
  lunch_kcal     integer default 0,
  dinner_kcal    integer default 0,
  snacks_kcal    integer default 0,
  notes          text,
  created_at     timestamptz default now(),
  updated_at     timestamptz default now(),
  unique (user_id, log_date)
);

-- Computed total via generated column
alter table public.calorie_logs
  add column if not exists total_kcal integer
    generated always as (
      coalesce(breakfast_kcal,0) + coalesce(lunch_kcal,0) +
      coalesce(dinner_kcal,0)    + coalesce(snacks_kcal,0)
    ) stored;

-- ============================================================
-- Row Level Security
-- ============================================================

alter table public.profiles     enable row level security;
alter table public.weight_logs  enable row level security;
alter table public.bp_logs      enable row level security;
alter table public.calorie_logs enable row level security;

-- Profiles: users see and edit only their own row
create policy "profiles: own row" on public.profiles
  for all using (auth.uid() = id);

-- Both users can read each other's profiles (for the partner view on progress page)
create policy "profiles: read partner" on public.profiles
  for select using (auth.uid() is not null);

-- Weight logs: own rows only
create policy "weight_logs: own" on public.weight_logs
  for all using (auth.uid() = user_id);

-- Both can read partner weight for progress comparison
create policy "weight_logs: read partner" on public.weight_logs
  for select using (auth.uid() is not null);

-- BP logs: own rows only
create policy "bp_logs: own" on public.bp_logs
  for all using (auth.uid() = user_id);

create policy "bp_logs: read partner" on public.bp_logs
  for select using (auth.uid() is not null);

-- Calorie logs: own rows only
create policy "calorie_logs: own" on public.calorie_logs
  for all using (auth.uid() = user_id);

-- ============================================================
-- Auto-create profile on first sign-in
-- ============================================================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- Updated_at triggers
-- ============================================================
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

create trigger calorie_logs_updated_at
  before update on public.calorie_logs
  for each row execute procedure public.set_updated_at();

-- ============================================================
-- Indexes for performance
-- ============================================================
create index if not exists weight_logs_user_date   on public.weight_logs(user_id, logged_date desc);
create index if not exists bp_logs_user_date        on public.bp_logs(user_id, logged_date desc);
create index if not exists calorie_logs_user_date   on public.calorie_logs(user_id, log_date desc);
