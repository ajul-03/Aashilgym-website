-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES (Extends Supabase Auth)
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  phone text unique not null,
  full_name text,
  role text check (role in ('admin', 'client')) default 'client',
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- CLIENT DETAILS (Static info)
create table client_details (
  id uuid references profiles(id) on delete cascade not null primary key,
  dob date,
  gender text check (gender in ('male', 'female', 'other')),
  height_cm numeric, -- stored in cm
  starting_weight numeric,
  
  -- Initial Body Metrics
  neck_cm numeric,
  waist_cm numeric,
  hip_cm numeric, -- for females
  
  activity_level text, -- 'sedentary', 'light', 'moderate', 'active', 'very_active'
  fitness_goal text check (fitness_goal in ('fat_loss', 'muscle_gain', 'maintenance')),
  
  -- Calculated Metrics (can be updated)
  target_calories integer,
  target_protein integer,
  target_carbs integer,
  target_fats integer,
  
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- SUBSCRIPTIONS
create table subscriptions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  plan_type text check (plan_type in ('monthly', 'quarterly', 'yearly')),
  status text check (status in ('active', 'expired', 'pending')) default 'pending',
  start_date timestamp with time zone,
  end_date timestamp with time zone,
  amount numeric,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- PROGRESS TRACKING (Weekly updates)
create table progress_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  date date default current_date,
  weight numeric,
  body_fat_percentage numeric,
  notes text,
  photos_front text,
  photos_side text,
  photos_back text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- WORKOUT PLANS
create table workout_plans (
  id uuid default uuid_generate_v4() primary key,
  trainer_id uuid references profiles(id),
  client_id uuid references profiles(id) not null,
  name text, -- e.g. "Week 1-4 Hypertrophy"
  description text,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- WORKOUT DAYS (Monday, Tuesday, etc.)
create table workout_days (
  id uuid default uuid_generate_v4() primary key,
  plan_id uuid references workout_plans(id) on delete cascade not null,
  day_name text, -- 'Monday', 'Day 1'
  focus_area text, -- 'Chest & Triceps'
  order_index integer
);

-- EXERCISES
create table exercises (
  id uuid default uuid_generate_v4() primary key,
  day_id uuid references workout_days(id) on delete cascade not null,
  name text not null,
  sets integer,
  reps text, -- "10-12"
  weight text, -- "20kg" or "Bodyweight"
  notes text,
  order_index integer
);

-- DIET PLANS
create table diet_plans (
  id uuid default uuid_generate_v4() primary key,
  trainer_id uuid references profiles(id),
  client_id uuid references profiles(id) not null,
  name text,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- MEALS
create table meals (
  id uuid default uuid_generate_v4() primary key,
  plan_id uuid references diet_plans(id) on delete cascade not null,
  meal_name text, -- 'Breakfast', 'Snack 1'
  description text, -- 'Oats + 2 Eggs'
  calories integer,
  protein integer,
  carbs integer,
  fats integer,
  order_index integer
);

-- RLS POLICIES (Security)
alter table profiles enable row level security;
alter table client_details enable row level security;
alter table subscriptions enable row level security;
alter table progress_logs enable row level security;
-- ... add policies as needed (Users can read their own data, Admins can read all)

create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
