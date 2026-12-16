create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create or replace function private.is_household_member(p_household_id uuid)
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

revoke all on function private.is_household_member(uuid) from public, anon;
grant execute on function private.is_household_member(uuid) to authenticated;

drop policy "Members can view their households" on public.households;
create policy "Members can view their households"
  on public.households for select to authenticated
  using (private.is_household_member(id));

drop policy "Members can view household membership" on public.household_members;
create policy "Members can view household membership"
  on public.household_members for select to authenticated
  using (private.is_household_member(household_id));

drop policy "Household members can view tasks" on public.tasks;
create policy "Household members can view tasks"
  on public.tasks for select to authenticated
  using (private.is_household_member(household_id));

drop policy "Household members can create tasks" on public.tasks;
create policy "Household members can create tasks"
  on public.tasks for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and private.is_household_member(household_id)
  );

drop policy "Household members can edit tasks" on public.tasks;
create policy "Household members can edit tasks"
  on public.tasks for update to authenticated
  using (private.is_household_member(household_id))
  with check (private.is_household_member(household_id));

drop policy "Household members can delete tasks" on public.tasks;
create policy "Household members can delete tasks"
  on public.tasks for delete to authenticated
  using (private.is_household_member(household_id));

create or replace function public.create_household_invite(p_household_id uuid)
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
  if not found or not private.is_household_member(p_household_id) then raise exception 'not_household_member'; end if;
  if (select count(*) from public.household_members where household_id = p_household_id) >= 2 then
    raise exception 'household_full';
  end if;

  insert into public.household_invites (household_id, created_by)
    values (p_household_id, v_user_id)
    returning household_invites.invite_token, household_invites.expires_at into v_token, v_expires_at;
  return query select v_token, v_expires_at;
end;
$$;

create or replace function public.complete_task(p_task_id uuid)
returns public.tasks
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_task public.tasks;
begin
  if v_user_id is null then raise exception 'authentication_required'; end if;
  select * into v_task from public.tasks where id = p_task_id for update;
  if not found then raise exception 'task_not_found'; end if;
  if not private.is_household_member(v_task.household_id) then raise exception 'not_household_member'; end if;

  if v_task.completed_at is null then
    update public.tasks set completed_by = v_user_id, completed_at = now()
      where id = p_task_id returning * into v_task;
  end if;
  return v_task;
end;
$$;

create or replace function public.reopen_task(p_task_id uuid)
returns public.tasks
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_task public.tasks;
begin
  if v_user_id is null then raise exception 'authentication_required'; end if;
  select * into v_task from public.tasks where id = p_task_id for update;
  if not found then raise exception 'task_not_found'; end if;
  if not private.is_household_member(v_task.household_id) then raise exception 'not_household_member'; end if;

  if v_task.completed_at is not null then
    update public.tasks set completed_by = null, completed_at = null
      where id = p_task_id returning * into v_task;
  end if;
  return v_task;
end;
$$;

drop function public.is_household_member(uuid);
