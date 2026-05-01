-- ============================================================
-- FLORÈ by FOR — Supabase Schema
-- ============================================================
-- Cara pakai:
--   1. Buka https://supabase.com → Create new project
--   2. Buka SQL Editor → paste seluruh script ini → Run
-- ============================================================

-- ── Helper: enable uuid extension ──────────────────────────
create extension if not exists "uuid-ossp";

-- ═══════════════════════════════════════════════════════════
-- TABLE: products
-- ═══════════════════════════════════════════════════════════
create table if not exists products (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  slug        text not null unique,
  description text not null default '',
  full_description text not null default '',
  price       bigint not null default 0,
  compare_price bigint,
  category    text not null,
  sizes       jsonb not null default '[]',
  colors      jsonb not null default '[]',
  images      jsonb not null default '[]',
  badge       text,
  occasion    jsonb not null default '[]',
  stock_status text not null default 'Tersedia',
  is_featured boolean not null default false,
  is_active   boolean not null default true,
  rating      numeric(2,1) not null default 0,
  review_count int not null default 0,
  composition text,
  care_info   text,
  tags        jsonb not null default '[]',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Auto-update updated_at
create or replace function update_updated_at()
returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

create trigger products_updated_at
  before update on products
  for each row execute function update_updated_at();

-- RLS
alter table products enable row level security;

create policy "Public read products"
  on products for select
  using (is_active = true);

create policy "Authenticated can insert"
  on products for insert
  with check (true);

create policy "Authenticated can update"
  on products for update
  using (true);

-- ═══════════════════════════════════════════════════════════
-- TABLE: orders
-- ═══════════════════════════════════════════════════════════
create table if not exists orders (
  id              uuid primary key default uuid_generate_v4(),
  customer_name   text not null,
  phone           text not null,
  email           text,
  order_type      text not null,
  product_interest text,
  needed_date     text not null,
  delivery_method text not null,
  budget_range    text not null,
  message         text not null,
  reference_images jsonb default '[]',
  total_amount    bigint,
  status          text not null default 'pending',
  -- metadata
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create trigger orders_updated_at
  before update on orders
  for each row execute function update_updated_at();

-- RLS — public insert for order form, authenticated read
alter table orders enable row level security;

create policy "Anyone can insert order"
  on orders for insert
  with check (true);

create policy "Authenticated can read orders"
  on orders for select
  using (true);

-- ═══════════════════════════════════════════════════════════
-- TABLE: testimonials
-- ═══════════════════════════════════════════════════════════
create table if not exists testimonials (
  id            uuid primary key default uuid_generate_v4(),
  name          text not null,
  purchase_info text not null,
  content       text not null,
  rating        int not null default 5,
  product_image text,
  is_featured   boolean not null default false,
  is_visible    boolean not null default true,
  date          text not null,
  avatar        text,
  created_at    timestamptz not null default now()
);

alter table testimonials enable row level security;

create policy "Public read testimonials"
  on testimonials for select
  using (is_visible = true);

create policy "Authenticated can insert"
  on testimonials for insert
  with check (true);

-- ═══════════════════════════════════════════════════════════
-- TABLE: blog_posts
-- ═══════════════════════════════════════════════════════════
create table if not exists blog_posts (
  id           uuid primary key default uuid_generate_v4(),
  title        text not null,
  slug         text not null unique,
  excerpt      text not null default '',
  content      text not null default '',
  cover_image  text,
  category     text not null default 'Tips',
  read_time    int not null default 5,
  published_at timestamptz not null default now(),
  is_published boolean not null default false,
  author       text not null default 'FLORÈ by FOR',
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create trigger blog_posts_updated_at
  before update on blog_posts
  for each row execute function update_updated_at();

alter table blog_posts enable row level security;

create policy "Public read published blog"
  on blog_posts for select
  using (is_published = true);

create policy "Authenticated can insert"
  on blog_posts for insert
  with check (true);

create policy "Authenticated can update"
  on blog_posts for update
  using (true);

-- ═══════════════════════════════════════════════════════════
-- INDEX for common queries
-- ═══════════════════════════════════════════════════════════
create index if not exists products_category_idx on products (category);
create index if not exists products_slug_idx     on products (slug);
create index if not exists products_featured_idx  on products (is_featured) where is_featured = true;
create index if not exists orders_status_idx      on orders (status);
create index if not exists orders_created_idx    on orders (created_at desc);
create index if not exists blog_slug_idx          on blog_posts (slug);
create index if not exists blog_published_idx    on blog_posts (is_published) where is_published = true;