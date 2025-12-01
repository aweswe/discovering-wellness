-- 1. Create a Dummy Tutor (if needed, or use existing admin/tutor)
-- For simplicity, we'll link the class to the first available profile.
-- If no profile exists, this might fail, so ensure at least one user exists.

DO $$
DECLARE
  tutor_id uuid;
BEGIN
  -- Get the first user ID (assuming you are the admin/tutor)
  SELECT id INTO tutor_id FROM public.profiles LIMIT 1;

  -- 2. Create the Dummy Class
  INSERT INTO public.classes (id, title, style, mode, scheduled_start, scheduled_end, tutor_id, max_students, passkey_required)
  VALUES (
    '00000000-0000-0000-0000-000000000000',
    'Morning Sunrise Flow',
    'Vinyasa',
    'online',
    NOW(),
    NOW() + INTERVAL '1 hour',
    tutor_id,
    20,
    true
  )
  ON CONFLICT (id) DO NOTHING; -- Skip if already exists

  -- 3. Create the Passkey
  INSERT INTO public.class_passkeys (class_id, code, expires_at, max_uses, is_active)
  VALUES (
    '00000000-0000-0000-0000-000000000000',
    '123456',
    NOW() + INTERVAL '1 day',
    100,
    true
  )
  ON CONFLICT (class_id, code) DO UPDATE
  SET is_active = true, expires_at = NOW() + INTERVAL '1 day';

END $$;
