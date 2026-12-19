-- ============================================================
--  Diseño · esquema de la base de datos (MySQL 8+)
--  Solo estructura: las tablas quedan vacías.
--  Uso: mysql -u root -p < database/schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS diseno_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE diseno_db;

-- Personas que pueden entrar a la plataforma
CREATE TABLE IF NOT EXISTS usuarios (
  id               INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  nombre           VARCHAR(120)  NOT NULL,
  correo           VARCHAR(190)  NOT NULL,
  contrasena_hash  VARCHAR(255)  NOT NULL,          -- bcrypt, nunca la contraseña en texto plano
  ultimo_acceso    DATETIME      NULL DEFAULT NULL,
  creado_en        DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en   DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_usuarios_correo (correo)
) ENGINE = InnoDB;
