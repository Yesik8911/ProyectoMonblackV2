const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productosController');

// Rutas usando funciones definidas en el controlador
router.get('/', productosController.obtenerProductos);
router.get('/:id', productosController.obtenerProductoPorId);
router.post('/', productosController.crearProducto);
router.put('/:id', productosController.actualizarProducto);
router.delete('/:id', productosController.eliminarProducto);

module.exports = router;
