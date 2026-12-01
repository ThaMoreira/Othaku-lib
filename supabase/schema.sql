-- Execute este script no SQL Editor do seu projeto Supabase.
create table if not exists public.library_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  mal_id integer not null,
  kind text not null check (kind in ('anime', 'manga')),
  title text not null,
  title_japanese text,
  image text,
  synopsis text,
  total_count integer,
  progress integer not null default 0 check (progress >= 0),
  status text not null default 'Quero consumir' check (status in ('Quero consumir', 'Em andamento', 'Concluído', 'Pausado')),
  score numeric(3,1),
  year integer,
  genres text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, kind, mal_id)
);

alter table public.library_items enable row level security;
create policy "Users can read their own library" on public.library_items for select using (auth.uid() = user_id);
create policy "Users can add to their own library" on public.library_items for insert with check (auth.uid() = user_id);
create policy "Users can update their own library" on public.library_items for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users can delete from their own library" on public.library_items for delete using (auth.uid() = user_id);

create index if not exists library_items_user_id_idx on public.library_items(user_id);
