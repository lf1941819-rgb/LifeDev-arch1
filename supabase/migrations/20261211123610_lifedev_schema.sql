begin;

create schema lifedev_private;
revoke all on schema lifedev_private from public, anon, authenticated;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'viewer'
    check (role in ('admin', 'editor', 'viewer', 'client')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contact_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 3 and 160),
  company text check (char_length(company) <= 180),
  email text not null check (
    char_length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  ),
  whatsapp text check (
    whatsapp ~ '^[+0-9().[:space:]-]{10,32}$'
    and char_length(regexp_replace(whatsapp, '[^0-9]', '', 'g')) between 10 and 15
  ),
  service_interest text check (char_length(service_interest) <= 180),
  message text check (char_length(message) <= 4000),
  source text check (char_length(source) <= 253),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references auth.users (id) on delete set null,
  lead_id uuid references public.contact_leads (id) on delete set null,
  status text not null default 'pending'
    check (status in ('pending', 'processing', 'paid', 'failed', 'cancelled', 'refunded')),
  total_amount numeric(12, 2) not null check (total_amount >= 0 and total_amount != 'NaN'::numeric),
  currency text not null default 'BRL' check (currency ~ '^[A-Z]{3}$'),
  payment_provider text not null default 'manual' check (payment_provider in ('manual', 'stripe')),
  items jsonb not null default '[]'::jsonb check (jsonb_typeof(items) = 'array'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- A payment request is a checkout attempt and may later be associated with an order.
create table public.payment_requests (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders (id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_whatsapp text not null,
  company_name text,
  service_name text not null,
  service_slug text not null,
  amount_brl numeric(12, 2) not null check (amount_brl > 0 and amount_brl != 'NaN'::numeric),
  payment_method text not null check (payment_method in ('pix', 'checkout_externo')),
  gateway_provider text,
  checkout_url text,
  pix_code text,
  pix_qr_code_url text,
  external_reference text,
  status text not null default 'pending'
    check (status in ('pending', 'awaiting_payment', 'paid', 'expired', 'failed', 'cancelled')),
  notes text,
  source text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (gateway_provider, external_reference)
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  code text not null unique,
  title text not null check (btrim(title) <> ''),
  layer text not null,
  category text,
  short_description text not null,
  description text not null,
  content text not null,
  architecture text not null,
  deliverables text[] not null default '{}',
  price_range text,
  image_url text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null check (btrim(author_name) <> ''),
  author_role text,
  company text,
  quote text not null check (btrim(quote) <> ''),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.content_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (btrim(title) <> ''),
  summary text not null default '',
  content text not null default '',
  cover_image_url text,
  cover_asset_key text,
  author text,
  category text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status <> 'published' or published_at is not null)
);

create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  question text not null check (btrim(question) <> ''),
  answer text not null check (btrim(answer) <> ''),
  display_order integer not null check (display_order >= 0),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (btrim(title) <> ''),
  category text not null default '',
  client_label text not null default '',
  short_description text not null default '',
  full_description text not null default '',
  cover_image_url text,
  cover_asset_key text,
  gallery jsonb not null default '[]'::jsonb check (jsonb_typeof(gallery) = 'array'),
  project_url text not null default '',
  entry_kind text not null default 'case' check (entry_kind in ('case', 'architecture_reference')),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (entry_kind = 'case' or nullif(btrim(client_label), '') is null)
);

create table public.ai_agents (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  code text not null unique,
  name text not null check (btrim(name) <> ''),
  species text not null,
  specialty text not null,
  short_role text not null,
  summary text not null,
  description text not null,
  responsibilities text[] not null default '{}',
  capabilities text[] not null default '{}',
  business_applications jsonb not null default '[]'::jsonb check (jsonb_typeof(business_applications) = 'array'),
  connected_systems text[] not null default '{}',
  portrait_asset text,
  cutout_asset text,
  hero_depth numeric(4, 3) not null default 0 check (hero_depth between 0 and 1),
  display_order integer not null check (display_order >= 0),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- The client upserts id=true. This prevents a second settings row.
create table public.site_settings (
  id boolean primary key default true check (id),
  company_display_name text not null check (char_length(btrim(company_display_name)) >= 2),
  main_whatsapp text not null default '',
  main_email text not null check (
    char_length(main_email) <= 254 and main_email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  ),
  support_email text not null default '',
  sales_email text not null default '',
  commercial_email text not null default '',
  financial_email text not null default '',
  instagram_url text not null default '',
  hero_headline text not null default '',
  hero_subheadline text not null default '',
  cta_primary_text text not null default '',
  cta_secondary_text text not null default '',
  about_text_short text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Identifiers remain available after source records or users are removed.
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid,
  entity text not null,
  record_id text not null,
  action text not null check (action in ('INSERT', 'UPDATE', 'DELETE')),
  created_at timestamptz not null default now()
);

create index contact_leads_created_at_idx on public.contact_leads (created_at desc);
create index contact_leads_status_created_at_idx on public.contact_leads (status, created_at desc);
create index orders_customer_id_idx on public.orders (customer_id);
create index orders_lead_id_idx on public.orders (lead_id);
create index orders_status_created_at_idx on public.orders (status, created_at desc);
create index payment_requests_order_id_idx on public.payment_requests (order_id);
create index content_posts_created_at_idx on public.content_posts (created_at desc);
create index content_posts_published_at_idx on public.content_posts (published_at desc) where status = 'published';
create index portfolio_items_created_at_idx on public.portfolio_items (created_at desc);
create index portfolio_items_case_idx on public.portfolio_items (id) where entry_kind = 'case';
create index audit_logs_created_at_idx on public.audit_logs (created_at desc);
create index audit_logs_entity_record_idx on public.audit_logs (entity, record_id, created_at desc);

create function lifedev_private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  new.updated_at := now();
  return new;
end;
$function$;

revoke all on function lifedev_private.set_updated_at() from public, anon, authenticated;

-- Lock every table down in the transaction that creates it, even with legacy default grants.
do $setup$
declare
  relation_name text;
begin
  foreach relation_name in array array[
    'profiles', 'contact_leads', 'orders', 'payment_requests', 'services',
    'testimonials', 'content_posts', 'faqs', 'portfolio_items', 'ai_agents',
    'site_settings', 'audit_logs'
  ]
  loop
    execute format('alter table public.%I enable row level security', relation_name);
    execute format('revoke all on table public.%I from public, anon, authenticated, service_role', relation_name);

    if relation_name <> 'audit_logs' then
      execute format(
        'create trigger set_updated_at before update on public.%I for each row execute function lifedev_private.set_updated_at()',
        relation_name
      );
    end if;
  end loop;
end;
$setup$;

commit;
