-- Amazon Touch — core schema
-- Households, NFC zones, catalog, refill intelligence, orders, and guardrails.

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------- enums
create type public.member_role as enum ('owner', 'adult', 'limited', 'guest');
create type public.order_status as enum ('draft', 'confirmed', 'placed', 'fulfilled', 'cancelled');
create type public.confirmation_mode as enum ('instant', 'quick_confirm');
create type public.delivery_mode as enum ('fast', 'cheap', 'simple');
create type public.product_category as enum ('bath', 'cleaning', 'kitchen', 'laundry', 'pet', 'baby', 'grocery');

-- --------------------------------------------------------------- profiles
create table public.users (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text,
  email       text,
  created_at  timestamptz not null default now()
);

-- ------------------------------------------------------------- households
create table public.households (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  address     text,
  owner_id    uuid references public.users (id) on delete set null,
  created_at  timestamptz not null default now()
);

create table public.household_members (
  id            uuid primary key default gen_random_uuid(),
  household_id  uuid not null references public.households (id) on delete cascade,
  user_id       uuid not null references public.users (id) on delete cascade,
  role          public.member_role not null default 'adult',
  display_name  text,
  color         text,
  created_at    timestamptz not null default now(),
  unique (household_id, user_id)
);

-- ----------------------------------------------------------- catalog
create table public.products (
  id            text primary key,
  name          text not null,
  brand         text not null,
  category      public.product_category not null,
  size_label    text,
  base_price    numeric(10, 2) not null check (base_price >= 0),
  image         text,
  trusted       boolean not null default false,
  days_per_unit integer not null default 30 check (days_per_unit > 0),
  created_at    timestamptz not null default now()
);

-- --------------------------------------------------------------- nfc zones
create table public.nfc_zones (
  id            uuid primary key default gen_random_uuid(),
  household_id  uuid not null references public.households (id) on delete cascade,
  name          text not null,
  room          text,
  icon          text,
  tint          text,
  tag_uid       text unique,
  deep_link     text,
  created_at    timestamptz not null default now()
);

create table public.zone_items (
  id                uuid primary key default gen_random_uuid(),
  zone_id           uuid not null references public.nfc_zones (id) on delete cascade,
  product_id        text not null references public.products (id) on delete cascade,
  default_quantity  integer not null default 1 check (default_quantity > 0),
  sort_order        integer not null default 0,
  unique (zone_id, product_id)
);

-- ---------------------------------------------------- intelligence inputs
create table public.purchase_history (
  id            uuid primary key default gen_random_uuid(),
  household_id  uuid not null references public.households (id) on delete cascade,
  product_id    text not null references public.products (id) on delete cascade,
  member_id     uuid references public.household_members (id) on delete set null,
  quantity      integer not null default 1,
  unit_price    numeric(10, 2) not null default 0,
  purchased_at  timestamptz not null default now()
);

create table public.usage_predictions (
  id                uuid primary key default gen_random_uuid(),
  household_id      uuid not null references public.households (id) on delete cascade,
  product_id        text not null references public.products (id) on delete cascade,
  confidence        numeric(4, 3) not null check (confidence between 0 and 1),
  days_until_empty  integer not null default 0,
  predicted_at      timestamptz not null default now(),
  unique (household_id, product_id)
);

create table public.refill_presets (
  id            uuid primary key default gen_random_uuid(),
  household_id  uuid not null references public.households (id) on delete cascade,
  name          text not null,
  product_ids   text[] not null default '{}',
  created_by    uuid references public.household_members (id) on delete set null,
  created_at    timestamptz not null default now()
);

-- ------------------------------------------------------------------ orders
create table public.orders (
  id            uuid primary key default gen_random_uuid(),
  household_id  uuid not null references public.households (id) on delete cascade,
  zone_id       uuid references public.nfc_zones (id) on delete set null,
  placed_by     uuid references public.household_members (id) on delete set null,
  mode          public.delivery_mode not null default 'simple',
  confirmation  public.confirmation_mode not null default 'instant',
  status        public.order_status not null default 'placed',
  subtotal      numeric(10, 2) not null default 0,
  savings       numeric(10, 2) not null default 0,
  delivery_fee  numeric(10, 2) not null default 0,
  coupon_code   text,
  total         numeric(10, 2) not null default 0,
  eta_label     text,
  placed_at     timestamptz not null default now()
);

create table public.order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references public.orders (id) on delete cascade,
  product_id  text not null references public.products (id) on delete cascade,
  quantity    integer not null default 1,
  unit_price  numeric(10, 2) not null default 0,
  line_total  numeric(10, 2) not null default 0
);

-- -------------------------------------------------------------- guardrails
create table public.budgets (
  household_id          uuid primary key references public.households (id) on delete cascade,
  max_basket            numeric(10, 2) not null default 120,
  high_cost_threshold   numeric(10, 2) not null default 75,
  approved_brands_only  boolean not null default false,
  auto_coupons          boolean not null default true,
  updated_at            timestamptz not null default now()
);

create table public.approved_brands (
  id            uuid primary key default gen_random_uuid(),
  household_id  uuid not null references public.households (id) on delete cascade,
  brand         text not null,
  unique (household_id, brand)
);

create table public.coupons_applied (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references public.orders (id) on delete cascade,
  code        text not null,
  percent_off numeric(4, 3) not null default 0,
  amount      numeric(10, 2) not null default 0,
  applied_at  timestamptz not null default now()
);

create table public.audit_events (
  id            uuid primary key default gen_random_uuid(),
  household_id  uuid not null references public.households (id) on delete cascade,
  member_id     uuid references public.household_members (id) on delete set null,
  event         text not null,
  detail        jsonb not null default '{}',
  created_at    timestamptz not null default now()
);

-- ----------------------------------------------------------------- indexes
create index on public.household_members (user_id);
create index on public.household_members (household_id);
create index on public.nfc_zones (household_id);
create index on public.zone_items (zone_id);
create index on public.purchase_history (household_id);
create index on public.usage_predictions (household_id);
create index on public.orders (household_id);
create index on public.order_items (order_id);
create index on public.approved_brands (household_id);

-- ------------------------------------------------- helper security functions
-- Membership check used throughout RLS. SECURITY DEFINER avoids recursive RLS
-- evaluation when policies reference household_members.
create or replace function public.is_household_member(hh uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.household_members hm
    where hm.household_id = hh and hm.user_id = auth.uid()
  );
$$;

create or replace function public.is_household_owner(hh uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.household_members hm
    where hm.household_id = hh and hm.user_id = auth.uid() and hm.role = 'owner'
  );
$$;

-- Mirror new auth users into public.users.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
