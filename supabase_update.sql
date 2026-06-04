-- Run this in your Supabase SQL Editor
ALTER TABLE profiles
  ADD COLUMN onboarding_completed BOOLEAN DEFAULT false,
  ADD COLUMN profile_data JSONB DEFAULT '{}'::jsonb,
  ADD COLUMN level INT DEFAULT 1,
  ADD COLUMN ecosystem_score INT DEFAULT 50,
  ADD COLUMN hiring_integrity DECIMAL(3,2) DEFAULT 0.00,
  ADD COLUMN compliance INT DEFAULT 100;
