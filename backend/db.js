const mysql = require('mysql2');

// Crear conexión
const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'JULIETA114136',
  database: 'licores_monblack'
});

// Conectar
conexion.connect((err) => {
  if (err) {
    console.error('❌ Error al conectar a la base de datos:', err);
    return;
  }
  console.log('✅ Conexión a la base de datos exitosa');

  // Hacer una consulta de prueba
  conexion.query('SELECT * FROM productos', (err, resultados) => {
    if (err) {
      console.error('❌ Error en la consulta:', err);
    } else {
      console.log('📦 Productos:', resultados);
    }

    // Cerrar la conexión
    conexion.end();
  });
});

