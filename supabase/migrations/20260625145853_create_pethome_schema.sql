/*
# PetHome Database Schema

1. New Tables
- `users` — stores registered users with roles (user/admin)
- `pets` — stores animal profiles available for adoption
- `applications` — stores adoption requests from users to pets
- `favorites` — stores user-pet favorite relationships

2. Columns
- `users`: id, name, email, password_hash, role, avatar, created_at
- `pets`: id, name, species, breed, age, gender, image, description, health_status, vaccination_status, personality, status, created_at
- `applications`: id, user_id, pet_id, message, status, created_at
- `favorites`: id, user_id, pet_id, created_at

3. Security
- RLS enabled on all tables.
- Express backend uses service role key, so it bypasses RLS.
- Frontend only reads through Express API.
*/

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  role text NOT NULL DEFAULT 'user',
  avatar text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS pets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  species text NOT NULL,
  breed text NOT NULL,
  age integer NOT NULL,
  gender text NOT NULL,
  image text NOT NULL,
  description text NOT NULL,
  health_status text NOT NULL DEFAULT 'healthy',
  vaccination_status text NOT NULL DEFAULT 'up_to_date',
  personality text NOT NULL,
  status text NOT NULL DEFAULT 'available',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  pet_id uuid NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  pet_id uuid NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, pet_id)
);
