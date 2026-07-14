-- =========================================================
-- PocketWise - Smart Expense Tracker
-- Database Schema
-- =========================================================
-- How to import:
--   mysql -u root -p < database/database.sql
-- or open this file in phpMyAdmin / MySQL Workbench and run it.
-- =========================================================

CREATE DATABASE IF NOT EXISTS expense_tracker
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE expense_tracker;

-- ---------------------------------------------------------
-- Table: users
-- ---------------------------------------------------------
DROP TABLE IF EXISTS transactions;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  avatar_url VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------
-- Table: transactions
-- ---------------------------------------------------------
CREATE TABLE transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  type ENUM('income', 'expense') NOT NULL,
  category VARCHAR(50) NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  description VARCHAR(255) DEFAULT NULL,
  transaction_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_transactions_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE INDEX idx_transactions_user ON transactions(user_id);
CREATE INDEX idx_transactions_date ON transactions(transaction_date);
CREATE INDEX idx_transactions_type ON transactions(type);

-- ---------------------------------------------------------
-- Seed data
-- ---------------------------------------------------------
-- Demo account
--   email    : demo@pocketwise.com
--   password : password123
-- (password is hashed using bcrypt, see backend/config/hash.js)
-- ---------------------------------------------------------

INSERT INTO users (name, email, password) VALUES
('Demo User', 'demo@pocketwise.com', '$2b$10$AeP0q1h89XieUd23c0NqyOpA7hy/iVDBPgrq38wI8po3nuPaCCDvi');

INSERT INTO transactions (user_id, type, category, amount, description, transaction_date) VALUES
(1, 'income',  'Salary',       7500000, 'Gaji bulanan Juni',        '2026-06-01'),
(1, 'income',  'Freelance',    1200000, 'Proyek desain logo',       '2026-06-05'),
(1, 'expense', 'Food',          450000, 'Belanja bulanan',          '2026-06-03'),
(1, 'expense', 'Transport',     250000, 'Bensin & parkir',          '2026-06-04'),
(1, 'expense', 'Bills',         600000, 'Listrik & internet',       '2026-06-06'),
(1, 'expense', 'Entertainment', 150000, 'Nonton bioskop',           '2026-06-10'),
(1, 'income',  'Bonus',         500000, 'Bonus kinerja',            '2026-06-12'),
(1, 'expense', 'Shopping',      320000, 'Baju baru',                '2026-06-15'),
(1, 'expense', 'Health',        200000, 'Vitamin & obat',           '2026-06-18'),
(1, 'expense', 'Education',     350000, 'Kursus online',            '2026-06-20');
