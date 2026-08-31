-- ============================================================
-- AutoLogic Workshop - Supabase Setup
-- Copy seluruh isi file ini ke Supabase SQL Editor lalu Run.
-- ============================================================

-- Sequence untuk kode customer otomatis (CST-8892, CST-8893, ...)
create sequence if not exists public.customers_code_seq start 8892;

-- Tabel Customers
create table if not exists public.customers (
  id            uuid primary key default gen_random_uuid(),
  customer_code text not null unique default 'CST-' || lpad(nextval('public.customers_code_seq')::text, 4, '0'),
  name          text not null,
  contact       text,
  status        text not null default 'In Progress'
                  check (status in ('Ready', 'In Progress', 'Pending', 'Completed')),
  created_at    timestamptz not null default now()
);

-- Tabel Vehicles (terhubung ke customer)
create table if not exists public.vehicles (
  id          uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  plate       text not null,
  model       text not null,
  vin         text,
  last_visit  date,
  created_at  timestamptz not null default now()
);

create index if not exists vehicles_customer_id_idx on public.vehicles(customer_id);

-- ============================================================
-- Row Level Security (RLS) - akses anon (demo)
-- ============================================================
alter table public.customers enable row level security;
alter table public.vehicles  enable row level security;

drop policy if exists "anon_select_customers" on public.customers;
create policy "anon_select_customers" on public.customers for select using (true);
drop policy if exists "anon_insert_customers" on public.customers;
create policy "anon_insert_customers" on public.customers for insert with check (true);
drop policy if exists "anon_update_customers" on public.customers;
create policy "anon_update_customers" on public.customers for update using (true);
drop policy if exists "anon_delete_customers" on public.customers;
create policy "anon_delete_customers" on public.customers for delete using (true);

drop policy if exists "anon_select_vehicles" on public.vehicles;
create policy "anon_select_vehicles" on public.vehicles for select using (true);
drop policy if exists "anon_insert_vehicles" on public.vehicles;
create policy "anon_insert_vehicles" on public.vehicles for insert with check (true);
drop policy if exists "anon_update_vehicles" on public.vehicles;
create policy "anon_update_vehicles" on public.vehicles for update using (true);
drop policy if exists "anon_delete_vehicles" on public.vehicles;
create policy "anon_delete_vehicles" on public.vehicles for delete using (true);

-- ============================================================
-- Seed data contoh (opsional)
-- ============================================================
insert into public.customers (name, contact, status) values
  ('Budi Santoso', '0812-3456-7890', 'Ready'),
  ('Siti Aminah', '0813-9876-5432', 'In Progress')
on conflict do nothing;

insert into public.vehicles (customer_id, plate, model, vin, last_visit)
select c.id, 'B 1234 ABC', 'Toyota Innova (2019)', 'MHFK23984723', '2023-10-12'
from public.customers c where c.customer_code = 'CST-8892'
on conflict do nothing;

insert into public.vehicles (customer_id, plate, model, vin, last_visit)
select c.id, 'D 4321 DEF', 'Honda HR-V (2021)', 'MHFK23984799', '2023-10-09'
from public.customers c where c.customer_code = 'CST-8893'
on conflict do nothing;
