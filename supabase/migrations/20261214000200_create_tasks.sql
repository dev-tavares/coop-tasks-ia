create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households (id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  task_date date not null,
  created_by uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  completed_by uuid references auth.users (id) on delete set null,
  completed_at timestamptz,
  check (completed_at is not null or completed_by is null)
);

create index tasks_household_date_created_idx
  on public.tasks (household_id, task_date, created_at, id);

alter table public.tasks enable row level security;
revoke all on public.tasks from anon, authenticated;
grant select, delete on public.tasks to authenticated;
grant insert (household_id, title, task_date, created_by) on public.tasks to authenticated;
grant update (title, task_date) on public.tasks to authenticated;

create policy "Household members can view tasks"
  on public.tasks for select to authenticated
  using (public.is_household_member(household_id));

create policy "Household members can create tasks"
  on public.tasks for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and public.is_household_member(household_id)
  );

create policy "Household members can edit tasks"
  on public.tasks for update to authenticated
  using (public.is_household_member(household_id))
  with check (public.is_household_member(household_id));

create policy "Household members can delete tasks"
  on public.tasks for delete to authenticated
  using (public.is_household_member(household_id));

create function public.complete_task(p_task_id uuid)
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
  if not public.is_household_member(v_task.household_id) then raise exception 'not_household_member'; end if;

  if v_task.completed_at is null then
    update public.tasks
      set completed_by = v_user_id, completed_at = now()
      where id = p_task_id
      returning * into v_task;
  end if;
  return v_task;
end;
$$;

create function public.reopen_task(p_task_id uuid)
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
  if not public.is_household_member(v_task.household_id) then raise exception 'not_household_member'; end if;

  if v_task.completed_at is not null then
    update public.tasks
      set completed_by = null, completed_at = null
      where id = p_task_id
      returning * into v_task;
  end if;
  return v_task;
end;
$$;

revoke all on function public.complete_task(uuid) from public, anon;
revoke all on function public.reopen_task(uuid) from public, anon;
grant execute on function public.complete_task(uuid) to authenticated;
grant execute on function public.reopen_task(uuid) to authenticated;

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
    and not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'tasks'
    ) then
    execute 'alter publication supabase_realtime add table public.tasks';
  end if;
end;
$$;
