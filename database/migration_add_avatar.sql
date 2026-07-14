-- Migration: add avatar_url column to existing users table
-- Run: mysql -u root -p expense_tracker < database/migration_add_avatar.sql

USE expense_tracker;

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS avatar_url VARCHAR(255) DEFAULT NULL AFTER password;
