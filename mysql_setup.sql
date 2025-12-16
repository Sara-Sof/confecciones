-- ============================================
-- Script de Configuración para MySQL Workbench
-- Sistema de Gestión de Confecciones
-- ============================================

-- Crear las bases de datos necesarias
CREATE DATABASE IF NOT EXISTS db_products CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS db_orders CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS db_users CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Usar la base de datos de productos
USE db_products;

-- Tabla de productos (se creará automáticamente por JPA, pero aquí está la estructura)
CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    size VARCHAR(50),
    color VARCHAR(100),
    category VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Datos iniciales para productos (Precios en Pesos Colombianos - COP)
INSERT INTO products (name, description, price, size, color, category) VALUES
('Camisa Formal Blanca', 'Camisa de vestir blanca para hombre, 100% algodón', 85000, 'M', 'Blanco', 'Camisas'),
('Pantalón Negro Clásico', 'Pantalón de vestir negro, corte clásico', 120000, '32', 'Negro', 'Pantalones'),
('Vestido Casual Floral', 'Vestido casual con estampado floral, manga corta', 95000, 'S', 'Multicolor', 'Vestidos'),
('Chaqueta Deportiva', 'Chaqueta deportiva con capucha, impermeable', 180000, 'L', 'Azul', 'Chaquetas'),
('Falda Plisada', 'Falda plisada de longitud media, elegante', 75000, 'M', 'Gris', 'Faldas'),
('Blusa Elegante', 'Blusa de manga larga, ideal para oficina', 65000, 'S', 'Beige', 'Blusas'),
('Jeans Clásicos', 'Jeans de corte recto, tela resistente', 110000, '30', 'Azul', 'Pantalones'),
('Abrigo Invernal', 'Abrigo largo para invierno, forrado', 250000, 'M', 'Negro', 'Abrigos'),
('Camiseta Polo', 'Camiseta tipo polo clásica', 45000, 'M', 'Rojo', 'Camisetas'),
('Sweater de Lana', 'Sweater tejido a mano', 95000, 'L', 'Verde', 'Sweaters'),
('Shorts Deportivos', 'Shorts para correr, tela transpirable', 35000, 'S', 'Negro', 'Deportivo'),
('Vestido de Noche', 'Vestido largo elegante para fiestas', 180000, 'M', 'Vino', 'Vestidos')
ON DUPLICATE KEY UPDATE name=name;

-- Usar la base de datos de pedidos
USE db_orders;

-- Tabla de clientes
CREATE TABLE IF NOT EXISTS customers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    address TEXT,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de pedidos
CREATE TABLE IF NOT EXISTS orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_date DATE NOT NULL,
    user_id BIGINT,
    customer_id BIGINT,
    status VARCHAR(50) DEFAULT 'CREADA',
    payment_method VARCHAR(50) DEFAULT 'EFECTIVO',
    total_amount DECIMAL(10, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de items de pedido
CREATE TABLE IF NOT EXISTS order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    size VARCHAR(50),
    color VARCHAR(100),
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Datos iniciales para clientes
INSERT INTO customers (name, phone, address, registration_date) VALUES
('María González', '3001234567', 'Calle 123 #45-67, Bogotá', NOW()),
('Juan Pérez', '3002345678', 'Avenida 78 #12-34, Medellín', NOW()),
('Ana Martínez', '3003456789', 'Carrera 56 #89-01, Cali', NOW()),
('Carlos Rodríguez', '3004567890', 'Calle 90 #23-45, Barranquilla', NOW()),
('Luisa Fernanda', '3109876543', 'Transversal 12 #34-56, Bucaramanga', NOW())
ON DUPLICATE KEY UPDATE name=name;

-- Datos iniciales para pedidos
-- Nota: Usamos IDs explícitos para asegurar la integridad
-- Pedido 1: CREADA (Cliente 1: María)
INSERT INTO orders (id, order_date, user_id, customer_id, status, payment_method, total_amount) VALUES
(1, CURRENT_DATE, 2, 1, 'CREADA', 'EFECTIVO', 170000)
ON DUPLICATE KEY UPDATE status=status;

INSERT INTO order_items (order_id, product_id, quantity, size, color, price) VALUES
(1, 1, 2, 'M', 'Blanco', 85000); -- 2 Camisas

-- Pedido 2: PROCESO (Cliente 2: Juan)
INSERT INTO orders (id, order_date, user_id, customer_id, status, payment_method, total_amount) VALUES
(2, DATE_SUB(CURRENT_DATE, INTERVAL 2 DAY), 2, 2, 'PROCESO', 'TRANSFERENCIA', 240000)
ON DUPLICATE KEY UPDATE status=status;

INSERT INTO order_items (order_id, product_id, quantity, size, color, price) VALUES
(2, 2, 2, '32', 'Negro', 120000); -- 2 Pantalones

-- Pedido 3: TERMINADO (Cliente 3: Ana) -> Sumará a Ingresos
INSERT INTO orders (id, order_date, user_id, customer_id, status, payment_method, total_amount) VALUES
(3, DATE_SUB(CURRENT_DATE, INTERVAL 5 DAY), 3, 3, 'TERMINADO', 'TARJETA', 95000)
ON DUPLICATE KEY UPDATE status=status;

INSERT INTO order_items (order_id, product_id, quantity, size, color, price) VALUES
(3, 3, 1, 'S', 'Multicolor', 95000); -- 1 Vestido

-- Pedido 4: TERMINADO (Cliente 4: Carlos) -> Sumará a Ingresos
INSERT INTO orders (id, order_date, user_id, customer_id, status, payment_method, total_amount) VALUES
(4, DATE_SUB(CURRENT_DATE, INTERVAL 10 DAY), 3, 4, 'TERMINADO', 'EFECTIVO', 360000)
ON DUPLICATE KEY UPDATE status=status;

INSERT INTO order_items (order_id, product_id, quantity, size, color, price) VALUES
(4, 4, 2, 'L', 'Azul', 180000); -- 2 Chaquetas

-- Usar la base de datos de usuarios
USE db_users;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'EMPLOYEE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Datos iniciales para usuarios
INSERT INTO users (username, password, role) VALUES
('admin', 'admin123', 'ADMIN'),
('empleado1', 'empleado123', 'EMPLOYEE'),
('empleado2', 'empleado123', 'EMPLOYEE'),
('gerente', 'gerente123', 'ADMIN')
ON DUPLICATE KEY UPDATE username=username;

-- ============================================
-- Verificación de las bases de datos
-- ============================================
SELECT 'Bases de datos creadas exitosamente' AS Status;

-- Mostrar las bases de datos creadas
SHOW DATABASES LIKE 'db_%';

-- Mostrar tablas de cada base de datos
SELECT 'Tablas en db_products:' AS Info;
USE db_products;
SHOW TABLES;

SELECT 'Tablas en db_orders:' AS Info;
USE db_orders;
SHOW TABLES;

SELECT 'Tablas en db_users:' AS Info;
USE db_users;
SHOW TABLES;

