const express = require('express');
const router = express.Router();
const db = require('../db');

// Registrar venta
router.post('/registrar', (req, res) => {
  const { id_cliente, productos } = req.body;
  const fecha_venta = new Date();

  // Calcular el total de la venta
  const total = productos.reduce((acc, p) => acc + (p.cantidad * p.precio), 0);

  // Insertar en tabla ventas
  const sqlVenta = 'INSERT INTO ventas (id_cliente, fecha_venta, total) VALUES (?, ?, ?)';
  db.query(sqlVenta, [id_cliente, fecha_venta, total], (err, result) => {
    if (err) {
      console.error('❌ Error al insertar en ventas:', err);
      return res.status(500).json({ error: 'Error al registrar la venta' });
    }

    const id_venta = result.insertId;

    // Insertar productos en detalle_venta
    productos.forEach((producto) => {
      const { id_producto, cantidad, precio } = producto;
      const subtotal = cantidad * precio;

      const sqlDetalle = `
        INSERT INTO detalle_venta (id_venta, id_producto, cantidad, precio_unitario, subtotal)
        VALUES (?, ?, ?, ?, ?)`;

      db.query(sqlDetalle, [id_venta, id_producto, cantidad, precio, subtotal], (err) => {
        if (err) console.error('❌ Error al insertar detalle_venta:', err);
      });

      // Actualizar stock del producto
      const sqlStock = 'UPDATE productos SET stock = stock - ? WHERE id = ?';
      db.query(sqlStock, [cantidad, id_producto], (err) => {
        if (err) console.error('❌ Error al actualizar stock:', err);
      });
    });

    res.status(200).json({ mensaje: '✅ Venta registrada con éxito', id_venta });
  });
});

module.exports = router;



