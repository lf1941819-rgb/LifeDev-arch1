begin;

-- Own-profile reads and administrative policies use the current Auth identity.
-- This private function avoids recursive RLS on profiles.
create function lifedev_private.is_active_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select auth.uid() is not null
    and coalesce(auth.jwt() ->> 'is_anonymous', 'false') <> 'true'
    and exists (
      select 1
      from public.profiles as profile
      where profile.id = auth.uid()
        and profile.role = 'admin'
        and profile.is_active
    );
$function$;

revoke all on function lifedev_private.is_active_admin() from public, anon, authenticated;
grant usage on schema lifedev_private to authenticated;
grant execute on function lifedev_private.is_active_admin() to authenticated;

create function lifedev_private.create_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  insert into public.profiles (id) values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$function$;

revoke all on function lifedev_private.create_profile() from public, anon, authenticated;

create trigger lifedev_auth_user_created
after insert on auth.users
for each row execute function lifedev_private.create_profile();

insert into public.profiles (id)
select id from auth.users
on conflict (id) do nothing;

grant select on public.profiles to authenticated;
grant update (role, is_active) on public.profiles to authenticated;
grant select, update on public.profiles to service_role;

create policy profiles_read_own
on public.profiles for select to authenticated
using (id = (select auth.uid()));

create policy profiles_read_admin
on public.profiles for select to authenticated
using ((select lifedev_private.is_active_admin()));

create policy profiles_update_admin
on public.profiles for update to authenticated
using ((select lifedev_private.is_active_admin()))
with check ((select lifedev_private.is_active_admin()));

-- A public submission can only insert the form fields. Postgres supplies the ID,
-- timestamps and status. No public SELECT policy exists for a lead.
grant insert (name, company, email, whatsapp, service_interest, message, source)
on public.contact_leads to anon, authenticated;
grant select, delete on public.contact_leads to authenticated;
grant update (status) on public.contact_leads to authenticated;
grant select, insert, update, delete on public.contact_leads to service_role;

create policy leads_submit
on public.contact_leads for insert to anon, authenticated
with check (status = 'new' and whatsapp is not null);

create policy leads_read_admin
on public.contact_leads for select to authenticated
using ((select lifedev_private.is_active_admin()));

create policy leads_update_admin
on public.contact_leads for update to authenticated
using ((select lifedev_private.is_active_admin()))
with check ((select lifedev_private.is_active_admin()));

create policy leads_delete_admin
on public.contact_leads for delete to authenticated
using ((select lifedev_private.is_active_admin()));

-- The content tables have identical admin rules. Published records may be read publicly.
do $content$
declare
  relation_name text;
  published_filter text;
begin
  foreach relation_name in array array[
    'services', 'testimonials', 'content_posts', 'faqs', 'portfolio_items', 'ai_agents'
  ]
  loop
    published_filter := case relation_name
      when 'content_posts' then 'status = ''published'' and published_at <= now()'
      else 'status = ''published'''
    end;

    execute format('grant select on public.%I to anon', relation_name);
    execute format('grant select, insert, update, delete on public.%I to authenticated, service_role', relation_name);
    execute format(
      'create policy read_published on public.%I for select to anon, authenticated using (%s)',
      relation_name, published_filter
    );
    execute format(
      'create policy read_admin on public.%I for select to authenticated using ((select lifedev_private.is_active_admin()))',
      relation_name
    );
    execute format(
      'create policy insert_admin on public.%I for insert to authenticated with check ((select lifedev_private.is_active_admin()))',
      relation_name
    );
    execute format(
      'create policy update_admin on public.%I for update to authenticated using ((select lifedev_private.is_active_admin())) with check ((select lifedev_private.is_active_admin()))',
      relation_name
    );
    execute format(
      'create policy delete_admin on public.%I for delete to authenticated using ((select lifedev_private.is_active_admin()))',
      relation_name
    );
  end loop;
end;
$content$;

-- site_settings contains only public institutional display data.
grant select on public.site_settings to anon, authenticated;
grant insert, update on public.site_settings to authenticated;
grant select, insert, update on public.site_settings to service_role;

create policy settings_read
on public.site_settings for select to anon, authenticated
using (id);

create policy settings_insert_admin
on public.site_settings for insert to authenticated
with check ((select lifedev_private.is_active_admin()));

create policy settings_update_admin
on public.site_settings for update to authenticated
using ((select lifedev_private.is_active_admin()))
with check ((select lifedev_private.is_active_admin()));

grant select, insert, update, delete on public.orders to authenticated, service_role;

create policy orders_read_admin on public.orders for select to authenticated
using ((select lifedev_private.is_active_admin()));

create policy orders_insert_admin on public.orders for insert to authenticated
with check ((select lifedev_private.is_active_admin()));

create policy orders_update_admin on public.orders for update to authenticated
using ((select lifedev_private.is_active_admin()))
with check ((select lifedev_private.is_active_admin()));

create policy orders_delete_admin on public.orders for delete to authenticated
using ((select lifedev_private.is_active_admin()));

-- Gateway-facing writes are reserved for a trusted server. No gateway is provisioned.
grant select on public.payment_requests to authenticated;
grant select, insert, update, delete on public.payment_requests to service_role;

create policy payments_read_admin
on public.payment_requests for select to authenticated
using ((select lifedev_private.is_active_admin()));

grant select on public.audit_logs to authenticated, service_role;

create policy audit_read_admin
on public.audit_logs for select to authenticated
using ((select lifedev_private.is_active_admin()));

create function lifedev_private.log_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  insert into public.audit_logs (actor_user_id, entity, record_id, action)
  values (
    auth.uid(),
    tg_table_name,
    case when tg_op = 'DELETE' then old.id::text else new.id::text end,
    tg_op
  );
  return null;
end;
$function$;

revoke all on function lifedev_private.log_change() from public, anon, authenticated;

do $audit$
declare
  relation_name text;
begin
  foreach relation_name in array array[
    'profiles', 'contact_leads', 'orders', 'payment_requests', 'services',
    'testimonials', 'content_posts', 'faqs', 'portfolio_items', 'ai_agents', 'site_settings'
  ]
  loop
    execute format(
      'create trigger log_change after insert or update or delete on public.%I for each row execute function lifedev_private.log_change()',
      relation_name
    );
  end loop;
end;
$audit$;

-- The UI uses getPublicUrl. These buckets are for public images only.
-- Storage's built-in RLS on storage.objects remains in place.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
select id, id, true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
from unnest(array['portfolio', 'posts', 'brand']) as bucket(id)
on conflict (id) do nothing;

do $storage_config$
begin
  if exists (
    select 1 from storage.buckets
    where id in ('portfolio', 'posts', 'brand')
      and (
        public is distinct from true
        or file_size_limit is distinct from 10485760
        or allowed_mime_types is distinct from array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
      )
  ) then
    raise exception 'Existing Life DevTech Storage buckets must be reconciled before applying this migration';
  end if;
end;
$storage_config$;

create policy lifedev_media_read_admin
on storage.objects for select to authenticated
using (bucket_id in ('portfolio', 'posts', 'brand') and (select lifedev_private.is_active_admin()));

create policy lifedev_media_insert_admin
on storage.objects for insert to authenticated
with check (bucket_id in ('portfolio', 'posts', 'brand') and (select lifedev_private.is_active_admin()));

create policy lifedev_media_update_admin
on storage.objects for update to authenticated
using (bucket_id in ('portfolio', 'posts', 'brand') and (select lifedev_private.is_active_admin()))
with check (bucket_id in ('portfolio', 'posts', 'brand') and (select lifedev_private.is_active_admin()));

create policy lifedev_media_delete_admin
on storage.objects for delete to authenticated
using (bucket_id in ('portfolio', 'posts', 'brand') and (select lifedev_private.is_active_admin()));

commit;
