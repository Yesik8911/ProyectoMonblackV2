CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL,
    Categoria VARCHAR(50),
    Precio DECIMAL(10,2),
    Stock INT,
    Fecha_ingreso DATE
);