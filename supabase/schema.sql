-- Run these in the Supabase SQL editor or via your migration tool

create extension if not exists "pgcrypto";

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text,
  name text,
  avatar_url text,
  created_at timestamptz default now()
);

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references users(id) on delete set null,
  content text not null,
  created_at timestamptz default now(),
  likes int default 0
);

create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references posts(id) on delete cascade,
  author_id uuid references users(id) on delete set null,
  content text,
  created_at timestamptz default now()
);

create table if not exists invites (
  id uuid primary key default gen_random_uuid(),
  code text unique,
  owner_id uuid references users(id),
  uses int default 0,
  created_at timestamptz default now()
);
