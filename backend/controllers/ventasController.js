// backend/controllers/ventasController.js
const db = require("../database");

exports.crearVenta = async (req, res) => {
  try {
    const { id_cliente, fecha_venta, total, metodo_pago, detalles_pago, productos } = req.body;

    // Insertar en tabla ventas
    const [result] = await db.query(
      "INSERT INTO ventas (id_cliente, fecha_venta, total, metodo_pago, detalles_pago) VALUES (?, ?, ?, ?, ?)",
      [id_cliente, fecha_venta, total, metodo_pago, detalles_pago]
    );

    const idVenta = result.insertId;

    // Insertar los productos en detalle_venta
    for (const prod of productos) {
      await db.query(
        "INSERT INTO detalle_venta (id_venta, id_producto, cantidad, precio_unitario, subtotal) VALUES (?, ?, ?, ?, ?)",
        [idVenta, prod.id, prod.cantidad, prod.precio_unitario, prod.subtotal]
      );
    }

    res.status(201).json({ mensaje: "Venta creada correctamente", id_venta: idVenta });
  } catch (error) {
    console.error("Error al crear la venta:", error);
    res.status(500).json({ error: "Error al registrar la venta" });
  }
};
