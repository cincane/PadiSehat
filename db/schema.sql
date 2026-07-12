-- Database Schema for PadiSehat Expert System

CREATE DATABASE IF NOT EXISTS `padi_expert_system`;
USE `padi_expert_system`;

-- Users Table (Admin & regular users if needed)
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(50) NOT NULL DEFAULT 'user',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Diseases Table
CREATE TABLE IF NOT EXISTS `diseases` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(50) NOT NULL UNIQUE,
  `name` VARCHAR(255) NOT NULL,
  `latin_name` VARCHAR(255) NULL,
  `description` TEXT NULL,
  `causes` TEXT NULL, -- Stored as JSON array or simple text
  `treatments` TEXT NULL, -- Stored as JSON array or simple text
  `prevention` TEXT NULL, -- Stored as JSON array or simple text
  `severity` VARCHAR(50) NOT NULL DEFAULT 'medium',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Symptoms Table
CREATE TABLE IF NOT EXISTS `symptoms` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(50) NOT NULL UNIQUE,
  `name` VARCHAR(255) NOT NULL,
  `description` TEXT NULL,
  `category` VARCHAR(50) NOT NULL DEFAULT 'visual',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Rules Table (Certainty Factor Rules mapping symptoms to diseases)
CREATE TABLE IF NOT EXISTS `rules` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `disease_id` INT NOT NULL,
  `symptom_id` INT NOT NULL,
  `cf` DOUBLE NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`disease_id`) REFERENCES `diseases`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`symptom_id`) REFERENCES `symptoms`(`id`) ON DELETE CASCADE,
  CONSTRAINT `disease_symptom_unique` UNIQUE (`disease_id`, `symptom_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;



-- Tambahkan tabel regions (kecamatan)
CREATE TABLE IF NOT EXISTS `regions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tambahkan tabel diagnosis_history untuk menyimpan riwayat diagnosa
CREATE TABLE IF NOT EXISTS `diagnosis_history` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `region_id` INT NOT NULL,
  `disease_id` INT NOT NULL,
  `certanity` DOUBLE NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`region_id`) REFERENCES `regions`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`disease_id`) REFERENCES `diseases`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert data kecamatan Sleman
INSERT INTO `regions` (`name`) VALUES 
('Sleman'),
('Kalasan'),
('Ngemplak'),
('Ngaglik'),
('Mlati'),
('Depok'),
('Berbah'),
('Prambanan'),
('Seyegan'),
('Tempel'),
('Turi'),
('Pakem'),
('Cangkringan');



-- Tambahkan kolom month ke tabel diagnosis_history
ALTER TABLE `diagnosis_history` 
ADD COLUMN `month` VARCHAR(7) NULL DEFAULT NULL AFTER `certanity`;

-- Update data existing dengan month dari created_at
UPDATE `diagnosis_history` 
SET `month` = DATE_FORMAT(created_at, '%Y-%m') 
WHERE `month` IS NULL;

-- Buat index untuk performa
ALTER TABLE `diagnosis_history` 
ADD INDEX `idx_month` (`month`);