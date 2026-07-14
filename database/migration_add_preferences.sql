-- Migration: add preference columns (preferred_language, preferred_currency, preferred_theme) to users table
-- Run: mysql -u root -p expense_tracker < database/migration_add_preferences.sql

USE expense_tracker;

ALTER TABLE users
  ADD COLUMN preferred_language VARCHAR(5) DEFAULT 'id',
  ADD COLUMN preferred_currency VARCHAR(3) DEFAULT 'IDR',
  ADD COLUMN preferred_theme VARCHAR(15) DEFAULT 'light';
