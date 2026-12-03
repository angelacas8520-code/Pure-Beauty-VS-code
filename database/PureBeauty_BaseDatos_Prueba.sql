
CREATE DATABASE IF NOT EXISTS pure_beauty_prueba
CHARACTER SET utf8mb4
COLLATE utf8mb4_0900_ai_ci;

USE pure_beauty_prueba;

-- Eliminacion de tablas anteriores
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS detalle_pedido;
DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS productos;
DROP TABLE IF EXISTS usuarios;
DROP TABLE IF EXISTS categorias;

SET FOREIGN_KEY_CHECKS = 1;

-- Tabla categorias
CREATE TABLE categorias (
    id INT NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY nombre (nombre)
) ENGINE=InnoDB
AUTO_INCREMENT=17
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;

-- Tabla usuarios
CREATE TABLE usuarios (
    id INT NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL,
    contrasena VARCHAR(255) NOT NULL,
    rol VARCHAR(20) NOT NULL DEFAULT 'CLIENTE',
    PRIMARY KEY (id),
    UNIQUE KEY correo (correo)
) ENGINE=InnoDB
AUTO_INCREMENT=2
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;

-- Tabla productos
CREATE TABLE productos (
    id INT NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(100) DEFAULT NULL,
    precio DECIMAL(10,2) DEFAULT NULL,
    cantidad INT DEFAULT NULL,
    id_categoria INT DEFAULT NULL,
    PRIMARY KEY (id),
    KEY fk_productos_categorias (id_categoria),
    CONSTRAINT fk_productos_categorias
        FOREIGN KEY (id_categoria)
        REFERENCES categorias (id)
) ENGINE=InnoDB
AUTO_INCREMENT=8
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;

-- Tabla pedidos
CREATE TABLE pedidos (
    id INT NOT NULL AUTO_INCREMENT,
    id_usuario INT NOT NULL,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    total DECIMAL(10,2) NOT NULL,
    estado VARCHAR(30) DEFAULT 'Pendiente',
    PRIMARY KEY (id),
    KEY fk_pedidos_usuarios (id_usuario),
    CONSTRAINT fk_pedidos_usuarios
        FOREIGN KEY (id_usuario)
        REFERENCES usuarios (id)
) ENGINE=InnoDB
AUTO_INCREMENT=13
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;

-- Tabla detalle_pedido
CREATE TABLE detalle_pedido (
    id INT NOT NULL AUTO_INCREMENT,
    id_pedido INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (id),
    KEY fk_detalle_pedido (id_pedido),
    KEY fk_detalle_producto (id_producto),
    CONSTRAINT fk_detalle_pedido
        FOREIGN KEY (id_pedido)
        REFERENCES pedidos (id),
    CONSTRAINT fk_detalle_producto
        FOREIGN KEY (id_producto)
        REFERENCES productos (id)
) ENGINE=InnoDB
AUTO_INCREMENT=8
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;

-- Datos de categorias
INSERT INTO categorias (id, nombre) VALUES
(4, 'Accesorios'),
(1, 'Labios'),
(3, 'Ojos'),
(2, 'Rostro');

-- Datos de usuarios
INSERT INTO usuarios
(id, nombre, correo, contrasena, rol)
VALUES
(1, 'Administrador', 'admin@purebeauty.com', '123456', 'ADMIN');

-- Datos de productos
INSERT INTO productos
(id, nombre, precio, cantidad, id_categoria)
VALUES
(3, 'Base liquida Pure Beauty', 45000.00, 10, 2),
(4, 'Labial Mate Pure Beauty', 22000.00, 15, 2),
(5, 'Brocha para Polvo Pure Beauty', 18000.00, 12, 2),
(6, 'Paleta de Sombras Pure Beauty', 35000.00, 8, 2),
(7, 'Rubor Pure Beauty', 28000.00, 17, 2);

-- Datos de pedidos
INSERT INTO pedidos
(id, id_usuario, fecha, total, estado)
VALUES
(1, 1, '2026-11-26 21:57:20', 45000.00, 'Pendiente'),
(2, 1, '2026-11-26 21:58:08', 45000.00, 'Pendiente'),
(3, 1, '2026-11-26 21:58:25', 45000.00, 'Pendiente'),
(4, 1, '2026-11-26 21:58:30', 45000.00, 'Pendiente'),
(5, 1, '2026-11-26 21:58:49', 45000.00, 'Pendiente'),
(6, 1, '2026-11-26 21:59:10', 45000.00, 'Pendiente'),
(8, 1, '2026-11-26 21:59:45', 45000.00, 'Pendiente'),
(10, 1, '2026-11-26 22:00:25', 45000.00, 'Pendiente'),
(12, 1, '2026-11-26 22:01:02', 45000.00, 'Pendiente');

-- Datos de detalle_pedido
INSERT INTO detalle_pedido
(id, id_pedido, id_producto, cantidad, precio_unitario, subtotal)
VALUES
(1, 1, 3, 1, 45000.00, 45000.00),
(2, 1, 3, 1, 45000.00, 45000.00),
(3, 1, 3, 1, 45000.00, 45000.00),
(4, 1, 3, 1, 45000.00, 45000.00),
(5, 1, 3, 1, 45000.00, 45000.00),
(6, 1, 3, 1, 45000.00, 45000.00),
(7, 1, 3, 1, 45000.00, 45000.00);

-- Consulta de productos
SELECT * FROM productos;

-- Consulta JOIN
SELECT
    p.id,
    p.nombre AS producto,
    p.precio,
    p.cantidad,
    c.nombre AS categoria
FROM productos p
INNER JOIN categorias c
    ON p.id_categoria = c.id;

-- Actualizacion de un producto
START TRANSACTION;

UPDATE productos
SET precio = 46000.00
WHERE id = 3;

-- Eliminacion de un producto
DELETE FROM productos
WHERE id = 7;

-- Consulta de verificacion
SELECT * FROM productos;

-- Restauracion de los datos originales
ROLLBACK;

-- Consultas finales
SELECT * FROM categorias;
SELECT * FROM usuarios;
SELECT * FROM productos;
SELECT * FROM pedidos;
SELECT * FROM detalle_pedido;
