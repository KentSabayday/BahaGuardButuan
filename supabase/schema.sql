create extension if not exists "uuid-ossp";

create type public.user_role as enum ('resident', 'responder', 'admin');
create type public.urgency_level as enum ('low', 'medium', 'high');
create type public.report_status as enum ('new', 'verified', 'resolved');
create type public.center_status as enum ('open', 'near_capacity', 'closed');

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  full_name text,
  barangay text,
  role public.user_role not null default 'resident',
  created_at timestamptz not null default now()
);

create table if not exists public.flood_reports (
  id uuid primary key default uuid_generate_v4(),
  reporter_id uuid references public.profiles(id) on delete set null,
  reporter_name text,
  barangay text not null,
  street text not null,
  water_level text not null,
  urgency public.urgency_level not null default 'low',
  notes text not null,
  photo_url text,
  status public.report_status not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.evacuation_centers (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  barangay text not null,
  address text not null,
  capacity integer not null default 0,
  contact text not null,
  status public.center_status not null default 'open',
  created_at timestamptz not null default now()
);

create table if not exists public.alerts (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  message text not null,
  barangay text,
  severity public.urgency_level not null default 'low',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.flood_reports enable row level security;
alter table public.evacuation_centers enable row level security;
alter table public.alerts enable row level security;

create or replace function public.is_responder()
returns boolean
language sql
security definer
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('responder', 'admin')
  );
$$;

-- Profiles
create policy "Users can view their profile" on public.profiles for select using (id = auth.uid() or public.is_responder());
create policy "Users can update their profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

-- Flood reports
create policy "Anyone can read flood reports" on public.flood_reports for select using (true);
create policy "Authenticated users can create reports" on public.flood_reports for insert with check (auth.role() = 'authenticated');
create policy "Reporters can update own reports" on public.flood_reports for update using (reporter_id = auth.uid()) with check (reporter_id = auth.uid());
create policy "Responders can manage reports" on public.flood_reports for all using (public.is_responder()) with check (public.is_responder());

-- Evacuation centers
create policy "Anyone can read evacuation centers" on public.evacuation_centers for select using (true);
create policy "Responders can manage evacuation centers" on public.evacuation_centers for all using (public.is_responder()) with check (public.is_responder());

-- Alerts
create policy "Anyone can read alerts" on public.alerts for select using (true);
create policy "Responders can create alerts" on public.alerts for insert with check (public.is_responder());
create policy "Responders can update alerts" on public.alerts for update using (public.is_responder()) with check (public.is_responder());
create policy "Responders can delete alerts" on public.alerts for delete using (public.is_responder());
