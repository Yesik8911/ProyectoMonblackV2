CREATE DATABASE Licores_Monblack;
USE Licores_Monblack;
ALTER TABLE productos ADD COLUMN proveedor_id INT;
ALTER TABLE productos ADD FOREIGN KEY (proveedor_id) REFERENCES proveedores(id);

CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    categoria VARCHAR(50),
    precio DECIMAL(10,2),
    stock INT,
    fecha_ingreso DATE
);
