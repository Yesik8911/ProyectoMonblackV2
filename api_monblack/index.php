<?php session_start(); ?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>inicio - Cerveza y Licores Monblack</title>
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>
    <header>
        <a href="#" class="logo"></a>
        <a href="index.php"><img src="img/logo.jpg" id="logo" alt="Logo de Licores Monblack"></a>
        <h1>Cerveza y Licores Monblack</h1>
        <nav>
            <ul>
            <?php if (!isset($_SESSION['usuario'])): ?>
                    <li><a href="registro.php">Registrarse</a></li>
                    <li><a href="login.php">Iniciar Sesión</a></li>
                <?php else: ?>
                    <li><a href="logout.php">Cerrar Sesión</a></li>
                    <li><strong>Bienvenido, <?php echo $_SESSION['usuario']; ?></strong></li>
                <?php endif; ?>
                <li><a href="registro.php">Registro</a></li>
                <li><a href="login.php">Iniciar Sesión</a></li>
                <li><a href="productos.php">Productos</a></li>
                <li><a href="ventas.php">Ventas</a></li>
                <li><a href="clientes.php">Clientes</a></li>
                <li><a href="admin.php">Administrador</a></li>
                <li><a href="vendedor.php">Vendedor</a></li>
                <li><a href="facturas.php">Facturas</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <section class="hero">
            <h2>Bienvenido a Licores Monblack</h2>
            <p>El mejor sistema de gestión para tu negocio de licores.</p>
            <?php if (!isset($_SESSION['usuario'])): ?>
                <a href="login.php" class="btn">Iniciar Sesión</a>
            <?php else: ?>
                <a href="productos.php" class="btn">Ir al Panel</a>
            <?php endif; ?>
            <a href="login.php" class="btn">Iniciar Sesión</a>
        </section>
    </main>

    <footer>
        <p>El exceso de alcohol es perjudicial para la salud.<br>
            Ley 30 de 1986. Prohíbase el expendio de bebidas embriagantes a menores de edad y mujeres embarazadas, Ley 124 de 1994.<br>
            Licores Monblack 2025
        </p>
    </footer> 
    <script src="js/index.js"></script>
</body>
</html>
