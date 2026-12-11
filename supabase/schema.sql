-- JSLingo: run once in a new Supabase project's SQL editor.
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  username text,
  device_mode text,
  timezone text not null default 'UTC',
  xp int not null default 0,
  gems int not null default 0,
  streak_count int not null default 0,
  last_active_date date,
  total_active_days int not null default 0,
  streak_freezes int not null default 1,
  hearts int not null default 5,
  hearts_refill_at timestamptz,
  league_tier text not null default 'Bronze',
  pending_repair jsonb,
  created_at timestamptz not null default now()
);
alter table public.profiles add column if not exists username text;
alter table public.profiles add column if not exists device_mode text;

create table public.activity_days (
  user_id uuid not null references public.profiles(id) on delete cascade,
  day date not null,
  xp_earned int not null default 0,
  exercises_done int not null default 0,
  primary key (user_id, day)
);
create index activity_days_user_day_desc on public.activity_days(user_id, day desc);
create table public.lesson_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id text not null,
  status text not null default 'available' check (status in ('available','completed')),
  best_score int not null default 0,
  perfect boolean not null default false,
  completed_at timestamptz,
  times_completed int not null default 0,
  primary key (user_id, lesson_id)
);
create table public.exercise_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id text not null,
  exercise_index int not null,
  attempts int not null default 0,
  solved boolean not null default false,
  hints_used int not null default 0,
  primary key (user_id, lesson_id, exercise_index)
);
create table public.achievements (
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id text not null,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);
create table public.league_weeks (
  user_id uuid not null references public.profiles(id) on delete cascade,
  week_start date not null,
  tier text not null,
  final_rank int not null,
  xp int not null default 0,
  primary key (user_id, week_start)
);
create table public.league_bots (
  user_id uuid not null references public.profiles(id) on delete cascade,
  week_start date not null,
  bot_index int not null,
  name text not null,
  avatar text not null,
  personality text not null,
  daily_rate numeric not null,
  week_xp int not null default 0,
  primary key (user_id, week_start, bot_index)
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, timezone)
  values (new.id, nullif(btrim(coalesce(new.raw_user_meta_data->>'username', '')), ''), 'UTC')
  on conflict (id) do update set username = excluded.username;
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.activity_days enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.exercise_progress enable row level security;
alter table public.achievements enable row level security;
alter table public.league_weeks enable row level security;
alter table public.league_bots enable row level security;

create policy "Own profile only" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "Own activity only" on public.activity_days for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Own lessons only" on public.lesson_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Own exercises only" on public.exercise_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Own achievements only" on public.achievements for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Own league weeks only" on public.league_weeks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Own league bots only" on public.league_bots for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
