-- ============================================================
-- Base de datos: PruebaGF
-- Motor: MySQL 8+ (compatible con MariaDB 10.4+)
-- Descripcion: Script de creacion para la prueba tecnica CRUD
--              de usuarios (Laravel + React)
-- ============================================================

CREATE DATABASE IF NOT EXISTS `PruebaGF`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `PruebaGF`;

-- ------------------------------------------------------------
-- Tabla: usuarios
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `usuarios`;

CREATE TABLE `usuarios` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `identificacion` VARCHAR(20) NOT NULL,
  `nombre_usuario` VARCHAR(50) NOT NULL,
  `apellidos` VARCHAR(100) NOT NULL,
  `nombres` VARCHAR(100) NOT NULL,
  `fecha_nacimiento` DATE NOT NULL,
  `celular` VARCHAR(20) NULL,
  `telefono` VARCHAR(20) NULL,
  `correo_personal` VARCHAR(150) NOT NULL,
  `estado_civil` ENUM('soltero','casado','divorciado','viudo','union_libre') NOT NULL,
  `sexo` ENUM('masculino','femenino','otro') NOT NULL,
  `direccion` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `usuarios_identificacion_unique` (`identificacion`),
  UNIQUE KEY `usuarios_nombre_usuario_unique` (`nombre_usuario`),
  UNIQUE KEY `usuarios_correo_personal_unique` (`correo_personal`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- Datos de ejemplo (opcional, puedes borrar este bloque)
-- ------------------------------------------------------------
INSERT INTO `usuarios`
  (`identificacion`, `nombre_usuario`, `apellidos`, `nombres`, `fecha_nacimiento`,
   `celular`, `telefono`, `correo_personal`, `estado_civil`, `sexo`, `direccion`,
   `created_at`, `updated_at`)
VALUES
  ('0912345678', 'jperez', 'Perez Lopez', 'Juan Carlos', '1990-05-14',
   '0991234567', '042123456', 'jperez@example.com', 'soltero', 'masculino',
   'Av. Siempre Viva 123, Guayaquil', NOW(), NOW()),
  ('0923456789', 'mgomez', 'Gomez Vera', 'Maria Fernanda', '1988-11-02',
   '0987654321', '042654321', 'mgomez@example.com', 'casado', 'femenino',
   'Calle 9 de Octubre, Guayaquil', NOW(), NOW());
