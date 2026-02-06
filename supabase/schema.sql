-- Create a table for public profiles using Supabase Auth
create table public.user_profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  gender text,
  age int,
  skin_tone text,
  body_type text,
  style_vibe text[],
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS)
alter table public.user_profiles enable row level security;

-- Policy: Users can view their own profile
create policy "Users can view own profile" on public.user_profiles
  for select using (auth.uid() = id);

-- Policy: Users can update their own profile
create policy "Users can update own profile" on public.user_profiles
  for update using (auth.uid() = id);

-- Policy: Users can insert their own profile
create policy "Users can insert own profile" on public.user_profiles
  for insert with check (auth.uid() = id);


-- Table for Saved Outfits
create table public.saved_outfits (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.user_profiles(id) not null,
  image_url text not null,
  title text,
  tags text[],
  palette text[],
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table public.saved_outfits enable row level security;

create policy "Users can view own saved outfits" on public.saved_outfits
  for select using (auth.uid() = user_id);

create policy "Users can insert own saved outfits" on public.saved_outfits
  for insert with check (auth.uid() = user_id);

-- Storage Bucket Setup (You must create 'outfit-images' bucket in dashboard manually or via policy)
-- Policy to allow authenticated users to upload images
-- insert into storage.buckets (id, name) values ('outfit-images', 'outfit-images');
-- create policy "Users can upload outfits" on storage.objects for insert with check ( bucket_id = 'outfit-images' and auth.role() = 'authenticated' );
-- create policy "Anyone can view outfits" on storage.objects for select using ( bucket_id = 'outfit-images' );
