-- Replace 'YOUR_EMAIL_HERE' with your actual email address
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users WHERE email = 'YOUR_EMAIL_HERE'
);
