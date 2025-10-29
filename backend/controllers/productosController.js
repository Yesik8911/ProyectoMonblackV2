// backend/controllers/productosController.js
const db = require('../db');        //  ✅  IMPORTACIÓN

// ────────────────  GET todos  ────────────────
const obtenerProductos = (req, res) => {
  db.query('SELECT * FROM productos', (err, rows) => {
    if (err) return res.status(500).json({ mensaje: 'Error al obtener productos', error: err });
    res.json(rows);
  });
};

// ────────────────  GET por id  ────────────────
const obtenerProductoPorId = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM productos WHERE id = ?', [id], (err, rows) => {
    if (err)  return res.status(500).json({ mensaje: 'Error al obtener el producto', error: err });
    if (!rows.length) return res.status(404).json({ mensaje: 'Producto no encontrado' });
    res.json(rows[0]);
  });
};

// ────────────────  POST  ────────────────
const crearProducto = (req, res) => {
  const { nombre, categoria, precio, stock, fecha_ingreso, proveedor_id } = req.body;
  if (!nombre || !precio) return res.status(400).json({ mensaje: 'Nombre y precio son obligatorios' });

  const sql = `
    INSERT INTO productos (nombre, categoria, precio, stock, fecha_ingreso, proveedor_id)
    VALUES (?,?,?,?,?,?)
  `;
  db.query(sql, [nombre, categoria, precio, stock, fecha_ingreso, proveedor_id], (err, result) => {
    if (err) return res.status(500).json({ mensaje: 'Error al crear producto', error: err });
    res.status(201).json({ mensaje: 'Producto creado', id: result.insertId });
  });
};

// ────────────────  PUT  ────────────────
const actualizarProducto = (req, res) => {
  const { id } = req.params;
  const { nombre, categoria, precio, stock, fecha_ingreso, proveedor_id } = req.body;
  if (!nombre || !precio) return res.status(400).json({ mensaje: 'Nombre y precio son obligatorios' });

  const sql = `
    UPDATE productos
    SET nombre=?, categoria=?, precio=?, stock=?, fecha_ingreso=?, proveedor_id=?
    WHERE id=?
  `;
  db.query(sql, [nombre, categoria, precio, stock, fecha_ingreso, proveedor_id, id], (err) => {
    if (err) return res.status(500).json({ mensaje: 'Error al actualizar producto', error: err });
    res.json({ mensaje: 'Producto actualizado' });
  });
};

// ────────────────  DELETE  ────────────────
const eliminarProducto = (req, res) => {
  db.query('DELETE FROM productos WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ mensaje: 'Error al eliminar producto', error: err });
    res.json({ mensaje: 'Producto eliminado' });
  });
};

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};
