-- Scamoo Neon PostgreSQL Database Schema

create extension if not exists vector;

-- 1. User Profiles (Firebase Google Sign-In + First-Time Name & Mobile Onboarding + Anonymous ID)
create table if not exists public.profiles (
  email text primary key,
  name text not null,
  mobile text not null,
  anonymous_id text not null unique,
  use_anonymous_publicly boolean default true,
  is_supporter boolean default false,
  daily_scans_used integer default 0,
  created_at timestamptz default now()
);

-- 2. Fraud & Scam Reports (Online Links, UPI, Instagram, Fake Products, Chitfunds, Persons)
create table if not exists public.scam_reports (
  id text primary key,
  title text not null,
  target text not null,
  category text not null,
  verdict text not null default 'fraud',
  trust_score integer not null default 15,
  report_count integer not null default 1,
  amount_lost_avg text default 'Not specified',
  highlighted_reason text not null,
  summary text not null,
  ordered_item text,
  received_item text,
  ai_signals jsonb default '[]'::jsonb,
  proof_urls jsonb default '[]'::jsonb,
  scamoo_verified boolean default false,
  scamoo_note text,
  reported_by text not null,
  created_at timestamptz default now()
);

-- 3. Local Stores & After-Sales Reviews (Separate from Fraud Reports)
create table if not exists public.local_stores (
  id text primary key,
  store_name text not null,
  target text not null,
  location_or_handle text default 'Local Store / Service',
  verdict text not null default 'suspicious',
  trust_score integer not null default 35,
  report_count integer not null default 1,
  after_sales_rating text default 'Not rated',
  owner_behavior text default 'Not specified',
  pricing_check text default 'Not specified',
  review_authenticity text default 'Community Submitted',
  highlighted_reason text not null,
  summary text not null,
  ai_signals jsonb default '[]'::jsonb,
  proof_urls jsonb default '[]'::jsonb,
  scamoo_verified boolean default false,
  scamoo_note text,
  reported_by text not null,
  created_at timestamptz default now()
);

-- 4. Reference Images (dHash + pgvector Embedding + OCR for Fraud & Local Store Images)
create table if not exists public.scam_report_images (
  id text primary key,
  report_id text references public.scam_reports(id) on delete cascade,
  local_store_id text references public.local_stores(id) on delete cascade,
  image_url text not null,
  dhash text not null,
  embedding vector(64) not null,
  ocr_text text default '',
  extracted_tokens jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

-- 5. User Scan History (Synced to My Account)
create table if not exists public.scan_history (
  id text primary key,
  user_email text not null,
  query text not null,
  detected_as text not null,
  verdict text not null,
  trust_score integer not null,
  checked_at text not null,
  created_at timestamptz default now()
);

-- 6. Ask Scamoo Mystery-Order / Investigation Requests
create table if not exists public.investigation_requests (
  id text primary key,
  target text not null,
  category text not null,
  request_type text not null,
  status text not null default 'pending',
  requested_by text not null,
  upvotes integer not null default 1,
  notes text not null,
  verdict text,
  official_finding text,
  created_at timestamptz default now()
);
