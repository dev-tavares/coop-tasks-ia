create table public.households (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.household_members (
  household_id uuid not null references public.households (id) on delete cascade,
  user_id uuid not null unique references auth.users (id) on delete cascade,
  role text not null check (role in ('owner', 'member')),
  joined_at timestamptz not null default now(),
  primary key (household_id, user_id)
);

create table public.household_invites (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households (id) on delete cascade,
  invite_token uuid not null unique default gen_random_uuid(),
  created_by uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days',
  accepted_at timestamptz
);

alter table public.households enable row level security;
alter table public.household_members enable row level security;
alter table public.household_invites enable row level security;

revoke all on public.households, public.household_members, public.household_invites from anon, authenticated;
grant select on public.households, public.household_members to authenticated;

create function public.is_household_member(p_household_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.household_members m
    where m.household_id = p_household_id and m.user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_household_member(uuid) from public, anon;
grant execute on function public.is_household_member(uuid) to authenticated;

create policy "Members can view their households"
  on public.households for select to authenticated
  using (public.is_household_member(id));

create policy "Members can view household membership"
  on public.household_members for select to authenticated
  using (public.is_household_member(household_id));

create function public.create_household()
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_household_id uuid;
begin
  if v_user_id is null then raise exception 'authentication_required'; end if;
  if exists (select 1 from public.household_members where user_id = v_user_id) then
    raise exception 'user_already_has_household';
  end if;

  insert into public.households (created_by) values (v_user_id) returning id into v_household_id;
  insert into public.household_members (household_id, user_id, role)
    values (v_household_id, v_user_id, 'owner');
  return v_household_id;
end;
$$;

create function public.create_household_invite(p_household_id uuid)
returns table (invite_token uuid, expires_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_token uuid;
  v_expires_at timestamptz;
begin
  if v_user_id is null then raise exception 'authentication_required'; end if;
  perform 1 from public.households where id = p_household_id for update;
  if not found or not public.is_household_member(p_household_id) then raise exception 'not_household_member'; end if;
  if (select count(*) from public.household_members where household_id = p_household_id) >= 2 then
    raise exception 'household_full';
  end if;

  insert into public.household_invites (household_id, created_by)
    values (p_household_id, v_user_id)
    returning household_invites.invite_token, household_invites.expires_at into v_token, v_expires_at;
  return query select v_token, v_expires_at;
end;
$$;

create function public.accept_household_invite(p_invite_token uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_household_id uuid;
begin
  if v_user_id is null then raise exception 'authentication_required'; end if;
  select i.household_id into v_household_id
    from public.household_invites i
    where i.invite_token = p_invite_token and i.accepted_at is null and i.expires_at > now()
    for update;
  if v_household_id is null then raise exception 'invite_invalid_or_expired'; end if;

  perform 1 from public.households where id = v_household_id for update;
  if exists (select 1 from public.household_members where user_id = v_user_id) then
    raise exception 'user_already_has_household';
  end if;
  if (select count(*) from public.household_members where household_id = v_household_id) >= 2 then
    raise exception 'household_full';
  end if;

  insert into public.household_members (household_id, user_id, role)
    values (v_household_id, v_user_id, 'member');
  update public.household_invites set accepted_at = now()
    where invite_token = p_invite_token;
  return v_household_id;
end;
$$;

revoke all on function public.create_household() from public, anon;
revoke all on function public.create_household_invite(uuid) from public, anon;
revoke all on function public.accept_household_invite(uuid) from public, anon;
grant execute on function public.create_household() to authenticated;
grant execute on function public.create_household_invite(uuid) to authenticated;
grant execute on function public.accept_household_invite(uuid) to authenticated;
