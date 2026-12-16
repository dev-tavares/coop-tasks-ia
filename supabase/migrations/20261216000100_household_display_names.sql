-- No caller-supplied user or household ID. Only display names of current members.
create function public.household_display_names()
returns table (user_id uuid, display_name text)
language sql stable security definer set search_path = ''
as $$
  select m.user_id, p.display_name
  from public.household_members m
  join public.user_profiles p on p.user_id = m.user_id
  where private.is_household_member(m.household_id);
$$;

revoke all on function public.household_display_names() from public, anon;
grant execute on function public.household_display_names() to authenticated;
