begin;

alter table public.contact_leads
  add column attribution jsonb,
  add constraint contact_leads_attribution_shape check (
    attribution is null or (
      jsonb_typeof(attribution) = 'object'
      and octet_length(attribution::text) <= 8192
      and attribution ?& array['first_page', 'first_touch', 'last_touch', 'conversion_page']
      and attribution - array['first_page', 'first_touch', 'last_touch', 'conversion_page', 'session_id'] = '{}'::jsonb
      and jsonb_typeof(attribution -> 'first_page') = 'string'
      and jsonb_typeof(attribution -> 'first_touch') = 'object'
      and jsonb_typeof(attribution -> 'last_touch') in ('object', 'null')
      and jsonb_typeof(attribution -> 'conversion_page') = 'string'
    )
  );

grant insert (attribution) on public.contact_leads to anon, authenticated;

comment on column public.contact_leads.attribution is
  'Consent-based acquisition snapshot captured when the lead was inserted. Null for historical leads or when measurement was not allowed.';

commit;
