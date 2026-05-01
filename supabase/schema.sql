-- LifeKeeper database schema
-- Выполни этот файл в Supabase SQL Editor.

create extension if not exists "pgcrypto";

create table if not exists public.life_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  category text not null check (
    category in (
      'document',
      'subscription',
      'warranty',
      'medicine',
      'cosmetics',
      'food',
      'payment',
      'home',
      'other'
    )
  ),
  due_date date not null,
  reminder_days_before int[] not null default '{1,7,30}',
  repeat_type text not null default 'none' check (
    repeat_type in ('none', 'weekly', 'monthly', 'quarterly', 'yearly')
  ),
  amount numeric(12, 2),
  currency text,
  notes text,
  is_done boolean not null default false,
  is_archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists life_items_user_id_idx on public.life_items(user_id);
create index if not exists life_items_due_date_idx on public.life_items(due_date);
create index if not exists life_items_category_idx on public.life_items(category);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_life_items_updated_at on public.life_items;

create trigger set_life_items_updated_at
before update on public.life_items
for each row
execute function public.set_updated_at();

alter table public.life_items enable row level security;

drop policy if exists "Users can select own life items" on public.life_items;
drop policy if exists "Users can insert own life items" on public.life_items;
drop policy if exists "Users can update own life items" on public.life_items;
drop policy if exists "Users can delete own life items" on public.life_items;

create policy "Users can select own life items"
on public.life_items
for select
to authenticated
using (
  auth.uid() is not null
  and user_id = auth.uid()
);

create policy "Users can insert own life items"
on public.life_items
for insert
to authenticated
with check (
  auth.uid() is not null
  and user_id = auth.uid()
);

create policy "Users can update own life items"
on public.life_items
for update
to authenticated
using (
  auth.uid() is not null
  and user_id = auth.uid()
)
with check (
  auth.uid() is not null
  and user_id = auth.uid()
);

create policy "Users can delete own life items"
on public.life_items
for delete
to authenticated
using (
  auth.uid() is not null
  and user_id = auth.uid()
);

create table if not exists public.life_item_files (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.life_items(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  storage_path text not null,
  file_name text not null,
  mime_type text,
  size_bytes bigint,
  created_at timestamptz not null default now()
);

alter table public.life_item_files enable row level security;

drop policy if exists "Users can select own files" on public.life_item_files;
drop policy if exists "Users can insert own files" on public.life_item_files;
drop policy if exists "Users can delete own files" on public.life_item_files;

create policy "Users can select own files"
on public.life_item_files
for select
to authenticated
using (
  auth.uid() is not null
  and user_id = auth.uid()
);

create policy "Users can insert own files"
on public.life_item_files
for insert
to authenticated
with check (
  auth.uid() is not null
  and user_id = auth.uid()
);

create policy "Users can delete own files"
on public.life_item_files
for delete
to authenticated
using (
  auth.uid() is not null
  and user_id = auth.uid()
);

insert into storage.buckets (id, name, public)
values ('life-files', 'life-files', false)
on conflict (id) do nothing;

drop policy if exists "Users can upload to own folder" on storage.objects;
drop policy if exists "Users can read own files" on storage.objects;
drop policy if exists "Users can delete own files" on storage.objects;

create policy "Users can upload to own folder"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'life-files'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Users can read own files"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'life-files'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Users can delete own files"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'life-files'
  and (storage.foldername(name))[1] = auth.uid()::text
);
