begin;

-- The API supplies a deterministic submission identifier. Status remains a database default.
grant insert (id) on public.contact_leads to anon, authenticated;

create function lifedev_private.limit_public_lead_intake()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  -- Serialize the short quota check across entry points and concurrent instances.
  perform pg_catalog.pg_advisory_xact_lock(803644711522913);

  -- Let the unique constraint signal a retry without consuming capacity.
  if exists (select 1 from public.contact_leads where id = new.id) then
    return new;
  end if;

  if (select count(*) from public.contact_leads
      where created_at >= now() - interval '1 minute') >= 60
    or (select count(*) from public.contact_leads
        where created_at >= now() - interval '10 minutes'
          and lower(email) = lower(new.email)) >= 4 then
    raise sqlstate 'PT429' using message = 'Lead intake limit reached';
  end if;

  return new;
end;
$function$;

revoke all on function lifedev_private.limit_public_lead_intake() from public, anon, authenticated;

-- The trigger is internal. It does not return lead data to the caller.
create trigger limit_public_lead_intake
before insert on public.contact_leads
for each row execute function lifedev_private.limit_public_lead_intake();

commit;
