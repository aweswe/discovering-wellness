-- Function to check if an email already exists in auth.users
-- This allows the frontend to show "Account already exists" even for unconfirmed users.

create or replace function public.email_exists(email_arg text)
returns boolean as $$
begin
  return exists (select 1 from auth.users where email = email_arg);
end;
$$ language plpgsql security definer;

-- Grant access to the API (anon key)
grant execute on function public.email_exists to anon;
grant execute on function public.email_exists to authenticated;
