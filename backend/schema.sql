-- 1. Profiles (Extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text check (role in ('student','tutor','admin')) default 'student',
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;

-- 2. Members (Who is actually doing yoga)
create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,

  full_name text not null,
  relation text,               -- self, spouse, child, etc
  age int,
  gender text,                 -- male, female, non_binary, prefer_not_to_say

  has_disability boolean default false,
  disability_details text,
  medical_conditions text,     -- PCOD, back pain, etc
  current_diet text,           -- veg, non_veg, vegan, satvik
  allergies text,
  activity_level text,         -- sedentary, light, moderate, high
  experience_level text,       -- beginner, intermediate, advanced
  primary_goal text,           -- weight_loss, PCOD, stress, prenatal, etc

  guardian_name text,
  guardian_phone text,
  emergency_contact_phone text,

  preferred_batch_time text,   -- e.g. "6–7 AM"
  notes_for_tutor text,

  is_blocked boolean default false,
  blocked_reason text,

  created_at timestamptz default now()
);

alter table public.members enable row level security;

-- 3. Plans and Subscriptions
create table if not exists public.plans (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  duration_days int not null,
  max_classes int,
  is_active boolean default true,
  created_at timestamptz default now()
);

alter table public.plans enable row level security;

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.members(id) on delete cascade,
  plan_id uuid not null references public.plans(id),
  start_date date not null,
  end_date date not null,
  status text check (status in ('active','expired','cancelled')) default 'active',
  remaining_classes int,
  created_at timestamptz default now()
);

alter table public.subscriptions enable row level security;

-- 4. Classes, Passkeys, Attendance, Leaves
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  style text,
  mode text check (mode in ('online','offline')) default 'online',
  scheduled_start timestamptz not null,
  scheduled_end timestamptz not null,
  tutor_id uuid not null references public.profiles(id),
  max_students int,
  passkey_required boolean default true,
  created_at timestamptz default now()
);

alter table public.classes enable row level security;

create table if not exists public.class_passkeys (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes(id) on delete cascade,
  code text not null,
  expires_at timestamptz not null,
  max_uses int default 100,
  used_count int default 0,
  is_active boolean default true,
  created_at timestamptz default now(),
  unique (class_id, code)
);

alter table public.class_passkeys enable row level security;

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.members(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade,
  passkey_id uuid references public.class_passkeys(id),
  status text check (status in ('present','absent','leave')) not null,
  joined_at timestamptz,
  created_at timestamptz default now(),
  unique (member_id, class_id)
);

alter table public.attendance enable row level security;

create table if not exists public.leaves (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.members(id) on delete cascade,
  date date not null,
  reason text,
  approved boolean default true,
  created_at timestamptz default now(),
  unique (member_id, date)
);



alter table public.leaves enable row level security;

-- 5. Triggers for User Management
-- Function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, new.raw_user_meta_data->>'full_name', 'student');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to call the function
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
