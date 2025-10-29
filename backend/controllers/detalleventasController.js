// backend/controllers/detalleventaController.js
const db = require("../database");

exports.obtenerDetallesPorVenta = async (req, res) => {
  try {
    const { idVenta } = req.params;
    const [detalles] = await db.query(
      "SELECT * FROM detalle_venta WHERE id_venta = ?",
      [idVenta]
    );
    res.json(detalles);
  } catch (error) {
    console.error("Error al obtener los detalles de la venta:", error);
    res.status(500).json({ error: "Error al consultar detalles" });
  }
};
