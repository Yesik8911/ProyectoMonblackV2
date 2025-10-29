// backend/routes/detalleventa.routes.js
const express = require('express');
const router = express.Router();

// Aquí podrías agregar rutas de ejemplo para detalle de ventas
router.get('/', (req, res) => {
  res.json({ mensaje: 'Ruta de detalle de ventas funcionando' });
});

module.exports = router;
