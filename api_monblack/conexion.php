<?php
$host = "localhost";
$usuario = "root"; // Tu usuario MySQL
$contrasena = "JULIETA114136"; // Tu contraseña MySQL
$baseDeDatos = "licores_monblack"; // Asegúrate que el nombre coincida con lo que creaste

$conexion = new mysqli($host, $usuario, $contrasena, $baseDeDatos);

// Verificar conexión
if ($conexion->connect_error) {
    die("❌ Conexión fallida: " . $conexion->connect_error);
} else {
    echo "✅ Conexión exitosa a la base de datos.";
}
?>

