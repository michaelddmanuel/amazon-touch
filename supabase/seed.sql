-- Amazon Touch — local seed data.
-- Product ids match the shared @amazon-touch/core catalog so the apps can later
-- read live data without remapping. Runs as the table owner (bypasses RLS).

-- ------------------------------------------------------------- catalog
insert into public.products (id, name, brand, category, size_label, base_price, image, trusted, days_per_unit) values
  ('tp-charmin',     'Ultra Soft Toilet Paper', 'Charmin',      'bath',     '18 mega rolls',   24.99, '🧻', true,  30),
  ('soap-method',    'Gel Hand Soap',           'Method',       'bath',     '12 oz',            4.49, '🧴', true,  24),
  ('tooth-colgate',  'Toothpaste 2-pack',       'Colgate',      'bath',     '5.1 oz ×2',        7.99, '🪥', true,  45),
  ('clean-clorox',   'Disinfecting Wipes',      'Clorox',       'cleaning', '75 ct ×3',        11.97, '🧽', true,  28),
  ('dish-dawn',      'Ultra Dish Soap',         'Dawn',         'kitchen',  '19.4 oz',          3.99, '🍽️', true,  26),
  ('towel-bounty',   'Paper Towels',            'Bounty',       'kitchen',  '12 rolls',        26.99, '🧻', true,  21),
  ('trash-glad',     'Tall Kitchen Bags',       'Glad',         'kitchen',  '13 gal, 110 ct',  18.49, '🗑️', true,  40),
  ('foil-reynolds',  'Aluminum Foil',           'Reynolds',     'kitchen',  '200 sq ft',        9.49, '📦', false, 90),
  ('coffee-peets',   'Whole Bean Coffee',       'Peet''s',      'grocery',  '32 oz',           21.95, '☕', true,  18),
  ('ziploc',         'Storage Bags',            'Ziploc',       'kitchen',  'Gallon, 75 ct',   10.99, '🛍️', false, 50),
  ('deter-tide',     'Liquid Detergent',        'Tide',         'laundry',  '92 loads',        19.99, '🧺', true,  35),
  ('soft-downy',     'Fabric Softener',         'Downy',        'laundry',  '103 oz',          12.49, '🌸', true,  38),
  ('pods-tide',      'PODS 3-in-1',             'Tide',         'laundry',  '81 ct',           22.99, '🧼', true,  33),
  ('stain-shout',    'Stain Remover',           'Shout',        'laundry',  '32 oz',            6.99, '✨', false, 60),
  ('pet-food-bb',    'Dry Dog Food',            'Blue Buffalo', 'pet',      '30 lb',           58.99, '🐕', true,  30),
  ('pet-litter',     'Clumping Litter',         'Arm & Hammer', 'pet',      '40 lb',           19.99, '🐈', true,  24),
  ('pet-treats',     'Dental Treats',           'Greenies',     'pet',      '36 ct',           24.99, '🦴', false, 28),
  ('pet-bags',       'Waste Bags',              'Earth Rated',  'pet',      '270 ct',          12.99, '♻️', true,  36),
  ('diaper-pampers', 'Baby Diapers Size 4',     'Pampers',      'baby',     '150 ct',          49.99, '👶', true,  20),
  ('wipes-huggies',  'Baby Wipes',              'Huggies',      'baby',     '608 ct',          21.99, '🧷', true,  22),
  ('formula',        'Infant Formula',          'Similac',      'baby',     '30.8 oz',         38.99, '🍼', true,  14),
  ('diaper-cream',   'Diaper Rash Cream',       'Desitin',      'baby',     '4 oz',             8.49, '🧴', false, 40);

-- --------------------------------------------------- demo auth users
insert into auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
values
  ('00000000-0000-0000-0000-000000000a01', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'alex@rivera.demo',   crypt('password123', gen_salt('bf')), now(), now(), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Alex Rivera"}'),
  ('00000000-0000-0000-0000-000000000a02', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'sam@rivera.demo',    crypt('password123', gen_salt('bf')), now(), now(), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Sam Rivera"}'),
  ('00000000-0000-0000-0000-000000000a03', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'jordan@rivera.demo', crypt('password123', gen_salt('bf')), now(), now(), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Jordan Rivera"}')
on conflict (id) do nothing;
-- (handle_new_user trigger mirrors these into public.users)

-- --------------------------------------------------------- household
insert into public.households (id, name, address, owner_id) values
  ('11111111-1111-1111-1111-111111111111', 'The Rivera Home', '1408 Maple Ave, Seattle, WA', '00000000-0000-0000-0000-000000000a01');

insert into public.household_members (id, household_id, user_id, role, display_name, color) values
  ('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000a01', 'owner',   'Alex',   '#FF9900'),
  ('22222222-2222-2222-2222-222222222202', '11111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000a02', 'adult',   'Sam',    '#2E90FA'),
  ('22222222-2222-2222-2222-222222222203', '11111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000a03', 'limited', 'Jordan', '#17B26A');

-- ------------------------------------------------------------- zones
insert into public.nfc_zones (id, household_id, name, room, icon, tint, tag_uid, deep_link) values
  ('33333333-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'Bathroom', 'Main bath',     'bath',    '#2E90FA', 'tag-bathroom', 'amazontouch://zone/bathroom'),
  ('33333333-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 'Kitchen',  'Kitchen',       'kitchen', '#FF9900', 'tag-kitchen',  'amazontouch://zone/kitchen'),
  ('33333333-0000-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', 'Laundry',  'Laundry room',  'laundry', '#17B26A', 'tag-laundry',  'amazontouch://zone/laundry'),
  ('33333333-0000-0000-0000-000000000004', '11111111-1111-1111-1111-111111111111', 'Pet',      'Mud room',      'pet',     '#F79009', 'tag-pet',      'amazontouch://zone/pet'),
  ('33333333-0000-0000-0000-000000000005', '11111111-1111-1111-1111-111111111111', 'Nursery',  'Nursery',       'nursery', '#9E77ED', 'tag-nursery',  'amazontouch://zone/nursery');

insert into public.zone_items (zone_id, product_id, sort_order) values
  ('33333333-0000-0000-0000-000000000001', 'tp-charmin', 0),
  ('33333333-0000-0000-0000-000000000001', 'soap-method', 1),
  ('33333333-0000-0000-0000-000000000001', 'tooth-colgate', 2),
  ('33333333-0000-0000-0000-000000000001', 'clean-clorox', 3),
  ('33333333-0000-0000-0000-000000000002', 'dish-dawn', 0),
  ('33333333-0000-0000-0000-000000000002', 'towel-bounty', 1),
  ('33333333-0000-0000-0000-000000000002', 'trash-glad', 2),
  ('33333333-0000-0000-0000-000000000002', 'coffee-peets', 3),
  ('33333333-0000-0000-0000-000000000002', 'ziploc', 4),
  ('33333333-0000-0000-0000-000000000002', 'foil-reynolds', 5),
  ('33333333-0000-0000-0000-000000000003', 'deter-tide', 0),
  ('33333333-0000-0000-0000-000000000003', 'soft-downy', 1),
  ('33333333-0000-0000-0000-000000000003', 'pods-tide', 2),
  ('33333333-0000-0000-0000-000000000003', 'stain-shout', 3),
  ('33333333-0000-0000-0000-000000000004', 'pet-food-bb', 0),
  ('33333333-0000-0000-0000-000000000004', 'pet-litter', 1),
  ('33333333-0000-0000-0000-000000000004', 'pet-treats', 2),
  ('33333333-0000-0000-0000-000000000004', 'pet-bags', 3),
  ('33333333-0000-0000-0000-000000000005', 'diaper-pampers', 0),
  ('33333333-0000-0000-0000-000000000005', 'wipes-huggies', 1),
  ('33333333-0000-0000-0000-000000000005', 'formula', 2),
  ('33333333-0000-0000-0000-000000000005', 'diaper-cream', 3);

-- --------------------------------------------------------- guardrails
insert into public.budgets (household_id, max_basket, high_cost_threshold, approved_brands_only, auto_coupons) values
  ('11111111-1111-1111-1111-111111111111', 120, 75, false, true);

insert into public.approved_brands (household_id, brand) values
  ('11111111-1111-1111-1111-111111111111', 'Charmin'),
  ('11111111-1111-1111-1111-111111111111', 'Method'),
  ('11111111-1111-1111-1111-111111111111', 'Colgate'),
  ('11111111-1111-1111-1111-111111111111', 'Clorox'),
  ('11111111-1111-1111-1111-111111111111', 'Dawn'),
  ('11111111-1111-1111-1111-111111111111', 'Bounty'),
  ('11111111-1111-1111-1111-111111111111', 'Glad'),
  ('11111111-1111-1111-1111-111111111111', 'Tide'),
  ('11111111-1111-1111-1111-111111111111', 'Downy'),
  ('11111111-1111-1111-1111-111111111111', 'Blue Buffalo'),
  ('11111111-1111-1111-1111-111111111111', 'Arm & Hammer'),
  ('11111111-1111-1111-1111-111111111111', 'Pampers'),
  ('11111111-1111-1111-1111-111111111111', 'Huggies'),
  ('11111111-1111-1111-1111-111111111111', 'Similac'),
  ('11111111-1111-1111-1111-111111111111', 'Peet''s');

-- ------------------------------------------- intelligence (predictions + history)
insert into public.usage_predictions (household_id, product_id, confidence, days_until_empty) values
  ('11111111-1111-1111-1111-111111111111', 'towel-bounty',   0.92, 2),
  ('11111111-1111-1111-1111-111111111111', 'dish-dawn',      0.81, 4),
  ('11111111-1111-1111-1111-111111111111', 'deter-tide',     0.74, 6),
  ('11111111-1111-1111-1111-111111111111', 'diaper-pampers', 0.69, 5);

insert into public.purchase_history (household_id, product_id, member_id, quantity, unit_price, purchased_at) values
  ('11111111-1111-1111-1111-111111111111', 'towel-bounty', '22222222-2222-2222-2222-222222222202', 1, 26.99, now() - interval '20 days'),
  ('11111111-1111-1111-1111-111111111111', 'dish-dawn',    '22222222-2222-2222-2222-222222222203', 1,  3.99, now() - interval '24 days'),
  ('11111111-1111-1111-1111-111111111111', 'deter-tide',   '22222222-2222-2222-2222-222222222201', 1, 19.99, now() - interval '30 days');

insert into public.refill_presets (household_id, name, product_ids, created_by) values
  ('11111111-1111-1111-1111-111111111111', 'Bathroom Refill', '{tp-charmin,soap-method,clean-clorox}', '22222222-2222-2222-2222-222222222201'),
  ('11111111-1111-1111-1111-111111111111', 'Kitchen Refill',  '{dish-dawn,towel-bounty,trash-glad}',  '22222222-2222-2222-2222-222222222201');

-- ----------------------------------------------------- a sample placed order
insert into public.orders (id, household_id, zone_id, placed_by, mode, confirmation, status, subtotal, savings, delivery_fee, coupon_code, total, eta_label, placed_at) values
  ('44444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', '33333333-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222202', 'simple', 'instant', 'placed', 50.27, 8.21, 0, 'STAPLES10', 45.24, 'Tomorrow by 5pm', now() - interval '1 day');

insert into public.order_items (order_id, product_id, quantity, unit_price, line_total) values
  ('44444444-4444-4444-4444-444444444444', 'towel-bounty', 1, 25.64, 25.64),
  ('44444444-4444-4444-4444-444444444444', 'dish-dawn',    1,  3.79,  3.79),
  ('44444444-4444-4444-4444-444444444444', 'trash-glad',   1, 17.57, 17.57);

insert into public.coupons_applied (order_id, code, percent_off, amount) values
  ('44444444-4444-4444-4444-444444444444', 'STAPLES10', 0.10, 5.03);

insert into public.audit_events (household_id, member_id, event, detail) values
  ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222202', 'order_placed', '{"order_id":"44444444-4444-4444-4444-444444444444","mode":"simple"}');
