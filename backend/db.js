const mysql = require('mysql2');

// Crear la conexión
const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'JULIETA114136',
  database: 'licores_monblack'
});

// Conectar y exportar
conexion.connect((err) => {
  if (err) {
    console.error('❌ Error al conectar a la base de datos:', err);
  } else {
    console.log('✅ Conexión a la base de datos exitosa');
    console.log('✅Conexión a MySQL establecida');
  }
});

module.exports = conexion;
