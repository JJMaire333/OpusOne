-- Schema matching src/lib/store.js. Run in the Supabase SQL editor when moving off localStorage.
create table tracks (
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  title text not null, genre text, audio_url text, artwork_url text,
  download_path text,            -- path in a PRIVATE storage bucket, never a public URL
  published boolean default true
);
create table gates (
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  track_id uuid references tracks on delete cascade, slug text unique not null,
  steps jsonb not null default '[]', active boolean default true
);
create table fans (
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  email text not null, gate_id uuid references gates on delete set null,
  consent boolean not null default false, source text,
  unique (email, gate_id)
);
create table curators (
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  name text not null, type text, genre text, url text, contact text, followers int default 0
);
create table pitches (
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  curator_id uuid references curators on delete cascade, track_id uuid references tracks on delete cascade,
  status text default 'draft', sent_at timestamptz, notes text
);
create table campaigns (
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  name text not null, platform text, spend numeric default 0,
  listeners int default 0, streams int default 0, saves int default 0
);

alter table tracks enable row level security;  alter table gates enable row level security;
alter table fans enable row level security;    alter table curators enable row level security;
alter table pitches enable row level security; alter table campaigns enable row level security;

-- Public can read published tracks and active gates; fans may only INSERT their own signup.
create policy "public read tracks" on tracks for select using (published);
create policy "public read gates"  on gates  for select using (active);
create policy "public signup"      on fans   for insert with check (consent);
-- Everything else: owner only (replace the uid with yours after you sign in once).
-- create policy "owner all" on tracks for all using (auth.uid() = '<your-user-id>');  (repeat per table)
