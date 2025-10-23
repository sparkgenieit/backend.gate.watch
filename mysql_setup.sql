-- Run in your local MySQL to create database and user (optional)
CREATE DATABASE IF NOT EXISTS gatewatch CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;

-- Create dedicated user (skip if you use root)
CREATE USER IF NOT EXISTS 'gatewatch'@'localhost' IDENTIFIED BY 'gatewatchpass';
GRANT ALL PRIVILEGES ON gatewatch.* TO 'gatewatch'@'localhost';
FLUSH PRIVILEGES;

-- Update your .env DATABASE_URL accordingly, e.g.:
-- DATABASE_URL="mysql://gatewatch:gatewatchpass@localhost:3306/gatewatch"
