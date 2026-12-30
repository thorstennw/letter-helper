-- Counts readings per day, to cap what the AI model can cost. Letters are never stored.
create table public.usage_days (
  day      date primary key,
  -- Random per day and deleted with it, so visitor hashes can't be traced back afterwards.
  salt     uuid not null default gen_random_uuid(),
  readings integer not null default 0
);

create table public.usage_visitors (
  day      date not null references public.usage_days (day) on delete cascade,
  visitor  text not null,
  readings integer not null default 0,
  primary key (day, visitor)
);

-- No policies and no grants: only the function below touches these tables.
alter table public.usage_days enable row level security;
alter table public.usage_visitors enable row level security;

-- Takes one reading from today's allowance. Returns 'ok', 'visitor_limit' or 'total_limit'.
create function public.use_reading(visitor_address text) returns text
  language plpgsql security definer set search_path = ''
  as $$
declare
  readings_per_visitor constant integer := 5;
  readings_in_total    constant integer := 50;
  today   constant date := (now() at time zone 'Europe/Berlin')::date;
  current_day     public.usage_days;
  visitor_hash    text;
  visitor_count   integer;
begin
  delete from public.usage_days where day < today;
  insert into public.usage_days (day) values (today) on conflict do nothing;
  -- The lock makes simultaneous requests count one after the other.
  select * into current_day from public.usage_days where day = today for update;

  if current_day.readings >= readings_in_total then
    return 'total_limit';
  end if;

  visitor_hash := encode(sha256(convert_to(current_day.salt::text || visitor_address, 'UTF8')), 'hex');
  select readings into visitor_count
    from public.usage_visitors where day = today and visitor = visitor_hash;
  if coalesce(visitor_count, 0) >= readings_per_visitor then
    return 'visitor_limit';
  end if;

  insert into public.usage_visitors (day, visitor, readings) values (today, visitor_hash, 1)
    on conflict (day, visitor) do update set readings = public.usage_visitors.readings + 1;
  update public.usage_days set readings = readings + 1 where day = today;
  return 'ok';
end;
$$;

-- Server only. With access for guests, anyone could use up the day's allowance directly.
revoke execute on function public.use_reading(text) from public, anon, authenticated;
grant execute on function public.use_reading(text) to service_role;
