-- Amazon Touch — Row Level Security
-- Everything is scoped to households the signed-in user belongs to. The global
-- product catalog is read-only to any authenticated user. Seed/admin writes run
-- as the table owner (superuser) and bypass these policies.

-- Enable RLS everywhere.
alter table public.users              enable row level security;
alter table public.households         enable row level security;
alter table public.household_members  enable row level security;
alter table public.products           enable row level security;
alter table public.nfc_zones          enable row level security;
alter table public.zone_items         enable row level security;
alter table public.purchase_history   enable row level security;
alter table public.usage_predictions  enable row level security;
alter table public.refill_presets     enable row level security;
alter table public.orders             enable row level security;
alter table public.order_items        enable row level security;
alter table public.budgets            enable row level security;
alter table public.approved_brands    enable row level security;
alter table public.coupons_applied    enable row level security;
alter table public.audit_events       enable row level security;

-- --------------------------------------------------------------- profiles
create policy "Read own profile" on public.users
  for select to authenticated using (id = auth.uid());
create policy "Insert own profile" on public.users
  for insert to authenticated with check (id = auth.uid());
create policy "Update own profile" on public.users
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Members can read profiles of people they share a household with.
create policy "Read household co-members" on public.users
  for select to authenticated using (
    exists (
      select 1
      from public.household_members me
      join public.household_members them on them.household_id = me.household_id
      where me.user_id = auth.uid() and them.user_id = public.users.id
    )
  );

-- ------------------------------------------------------------- households
create policy "Members read household" on public.households
  for select to authenticated using (public.is_household_member(id));
create policy "Create household as owner" on public.households
  for insert to authenticated with check (owner_id = auth.uid());
create policy "Owner updates household" on public.households
  for update to authenticated using (public.is_household_owner(id)) with check (public.is_household_owner(id));
create policy "Owner deletes household" on public.households
  for delete to authenticated using (public.is_household_owner(id));

-- --------------------------------------------------------- household_members
create policy "Members read roster" on public.household_members
  for select to authenticated using (public.is_household_member(household_id));
create policy "Join self or owner adds" on public.household_members
  for insert to authenticated with check (user_id = auth.uid() or public.is_household_owner(household_id));
create policy "Owner manages members" on public.household_members
  for update to authenticated using (public.is_household_owner(household_id)) with check (public.is_household_owner(household_id));
create policy "Owner removes members" on public.household_members
  for delete to authenticated using (public.is_household_owner(household_id));

-- ------------------------------------------------------- catalog (read-only)
create policy "Authenticated read catalog" on public.products
  for select to authenticated using (true);

-- --------------------------------------------------------------- nfc zones
create policy "Members manage zones" on public.nfc_zones
  for all to authenticated
  using (public.is_household_member(household_id))
  with check (public.is_household_member(household_id));

create policy "Members manage zone items" on public.zone_items
  for all to authenticated
  using (exists (select 1 from public.nfc_zones z where z.id = zone_id and public.is_household_member(z.household_id)))
  with check (exists (select 1 from public.nfc_zones z where z.id = zone_id and public.is_household_member(z.household_id)));

-- ----------------------------------------------------- intelligence inputs
create policy "Members manage purchase history" on public.purchase_history
  for all to authenticated
  using (public.is_household_member(household_id))
  with check (public.is_household_member(household_id));

create policy "Members manage predictions" on public.usage_predictions
  for all to authenticated
  using (public.is_household_member(household_id))
  with check (public.is_household_member(household_id));

create policy "Members manage presets" on public.refill_presets
  for all to authenticated
  using (public.is_household_member(household_id))
  with check (public.is_household_member(household_id));

-- ------------------------------------------------------------------ orders
create policy "Members manage orders" on public.orders
  for all to authenticated
  using (public.is_household_member(household_id))
  with check (public.is_household_member(household_id));

create policy "Members manage order items" on public.order_items
  for all to authenticated
  using (exists (select 1 from public.orders o where o.id = order_id and public.is_household_member(o.household_id)))
  with check (exists (select 1 from public.orders o where o.id = order_id and public.is_household_member(o.household_id)));

create policy "Members read coupons" on public.coupons_applied
  for all to authenticated
  using (exists (select 1 from public.orders o where o.id = order_id and public.is_household_member(o.household_id)))
  with check (exists (select 1 from public.orders o where o.id = order_id and public.is_household_member(o.household_id)));

-- -------------------------------------------------------------- guardrails
create policy "Members read budget" on public.budgets
  for select to authenticated using (public.is_household_member(household_id));
create policy "Owner manages budget" on public.budgets
  for all to authenticated
  using (public.is_household_owner(household_id))
  with check (public.is_household_owner(household_id));

create policy "Members read brands" on public.approved_brands
  for select to authenticated using (public.is_household_member(household_id));
create policy "Owner manages brands" on public.approved_brands
  for all to authenticated
  using (public.is_household_owner(household_id))
  with check (public.is_household_owner(household_id));

create policy "Members read audit" on public.audit_events
  for select to authenticated using (public.is_household_member(household_id));
create policy "Members write audit" on public.audit_events
  for insert to authenticated with check (public.is_household_member(household_id));
