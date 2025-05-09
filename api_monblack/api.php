<?php
header("Content-Type: application/json");

include 'conexion.php';

$sql = "SELECT * FROM licores_monblack";
$resultado = $conexion->query($sql);

$datos = [];

if ($resultado->num_rows > 0) {
    while ($fila = $resultado->fetch_assoc()) {
        $datos[] = $fila;
    }
}

echo json_encode($datos);
?>
