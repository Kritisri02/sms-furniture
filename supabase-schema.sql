-- Run this in your Supabase SQL Editor

-- Products table
create table products (
  id uuid default gen_random_uuid() primary key,
  name_en text not null,
  name_hi text not null,
  description_en text default '',
  description_hi text default '',
  price numeric not null,
  original_price numeric,
  category text not null,
  brand text not null,
  images text[] default '{}',
  stock integer default 1,
  emi_available boolean default false,
  featured boolean default false,
  created_at timestamptz default now()
);

-- Orders table
create table orders (
  id uuid default gen_random_uuid() primary key,
  user_name text not null,
  user_email text not null,
  user_phone text not null,
  user_address text not null,
  items jsonb not null,
  total numeric not null,
  payment_id text,
  payment_status text default 'pending' check (payment_status in ('pending','paid','failed')),
  order_status text default 'placed' check (order_status in ('placed','processing','delivered','cancelled')),
  emi_selected boolean default false,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table products enable row level security;
alter table orders enable row level security;

-- Products: public read, authenticated write
create policy "Public read products" on products for select using (true);
create policy "Admin insert products" on products for insert with check (auth.role() = 'authenticated');
create policy "Admin update products" on products for update using (auth.role() = 'authenticated');
create policy "Admin delete products" on products for delete using (auth.role() = 'authenticated');

-- Orders: public insert (customers), authenticated read/update (admin)
create policy "Public insert orders" on orders for insert with check (true);
create policy "Admin read orders" on orders for select using (auth.role() = 'authenticated');
create policy "Admin update orders" on orders for update using (auth.role() = 'authenticated');
create policy "User read own order" on orders for select using (true);

-- Storage bucket for product images
-- Go to Storage in Supabase dashboard and create a bucket named: product-images (public)
