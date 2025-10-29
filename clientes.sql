CREATE TABLE clientes (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    Numero_factura VARCHAR(100),
    Nombre_cliente VARCHAR(100) NOT NULL,
    Identificacion VARCHAR(100),
    Telefono VARCHAR(20),
    Email VARCHAR(100),
    Direccion VARCHAR(255)
);