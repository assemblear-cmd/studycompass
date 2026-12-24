-- StudyCompass accounts: one row per person, holding only what the catalogue needs to filter itself.
-- The e-mail address stays in auth.users and is never copied here.

create table public.profiles (
  user_id        uuid primary key references auth.users (id) on delete cascade,
  country        text not null default '' check (country ~ '^([A-Z]{2})?$'),
  stage          text not null default '' check (stage in ('', 'school', 'bachelor', 'master', 'phd')),
  interests      text[] not null default '{}' check (interests <@ array['scholarship', 'grant', 'exchange', 'research']),
  -- Programme ids from src/data/programs.mjs. The site decides what they mean; here only the shape is checked.
  tracked        text[] not null default '{}' check (
                   cardinality(tracked) <= 100
                   and length(array_to_string(tracked, ',')) <= 6100
                   and array_to_string(tracked, ',', '?') ~ '^[a-z0-9,-]*$'
                 ),
  remind         boolean not null default true,
  lang           text not null default 'es' check (lang in ('es', 'en', 'ru')),
  updated_at     timestamptz not null default now(),
  -- Only for the reminder e-mails; not readable or writable by the account itself.
  reminded_month date,
  unsubscribe_token uuid not null unique default gen_random_uuid()
);

comment on table public.profiles is 'Answers and tracked programmes of each account. Row-level security: owner only.';

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.touch_updated_at();

-- Who can do what -----------------------------------------------------------------------------------

alter table public.profiles enable row level security;

create policy "read own profile" on public.profiles for select to authenticated
  using (user_id = (select auth.uid()));
create policy "create own profile" on public.profiles for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy "change own profile" on public.profiles for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Column by column, so the two reminder columns stay out of reach even for the owner of the row.
revoke all on public.profiles from anon, authenticated;
grant select (user_id, country, stage, interests, tracked, remind, lang),
      insert (user_id, country, stage, interests, tracked, remind, lang),
      update (user_id, country, stage, interests, tracked, remind, lang)
  on public.profiles to authenticated;
grant select, update on public.profiles to service_role;

-- Functions -----------------------------------------------------------------------------------------

-- Deletes the person who calls it. The profile goes with the account (on delete cascade).
create function public.delete_account() returns void
language sql security definer set search_path = '' as $$
  delete from auth.users where id = (select auth.uid());
$$;

-- Turns reminders off from the link in an e-mail. Says nothing about whether the token exists.
create function public.unsubscribe(token uuid) returns void
language sql security definer set search_path = '' as $$
  update public.profiles set remind = false where unsubscribe_token = token;
$$;

-- The next people to look at for this month's e-mail, with their address. Server only.
create function public.reminder_batch(for_month date, batch_size int)
returns table (user_id uuid, email text, country text, tracked text[], lang text, unsubscribe_token uuid)
language sql stable security definer set search_path = '' as $$
  select p.user_id, u.email::text, p.country, p.tracked, p.lang, p.unsubscribe_token
  from public.profiles p
  join auth.users u on u.id = p.user_id
  where p.remind
    and cardinality(p.tracked) > 0
    and (p.reminded_month is null or p.reminded_month < for_month)
    and u.email is not null
    and u.email_confirmed_at is not null
  order by p.user_id
  limit least(batch_size, 500);
$$;

create function public.mark_reminded(person uuid, for_month date) returns void
language sql security definer set search_path = '' as $$
  update public.profiles set reminded_month = for_month where user_id = person;
$$;

-- New functions can be called by everyone unless that is taken back.
revoke all on function public.touch_updated_at() from public, anon, authenticated;
revoke all on function public.delete_account() from public, anon, authenticated;
revoke all on function public.unsubscribe(uuid) from public, anon, authenticated;
revoke all on function public.reminder_batch(date, int) from public, anon, authenticated;
revoke all on function public.mark_reminded(uuid, date) from public, anon, authenticated;
grant execute on function public.delete_account() to authenticated;
grant execute on function public.unsubscribe(uuid) to anon, authenticated, service_role;
grant execute on function public.reminder_batch(date, int), public.mark_reminded(uuid, date) to service_role;
