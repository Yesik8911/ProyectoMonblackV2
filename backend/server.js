const express = require('express');
const path = require('path');
const app = express();

// Servir archivos estáticos (HTML, CSS, JS, imágenes)
app.use(express.static(path.join(__dirname, '../')));

// Ruta por defecto → index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../index.html'));
});

// Servidor en puerto 5000
const port = 5000;
app.listen(port, () => {
  console.log(`✅ Servidor corriendo en: http://localhost:${port}`);
});
