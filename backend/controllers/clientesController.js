const db = require('../db'); // Usa 'db' no 'pool'

exports.obtenerClientes = (req, res) => {
  db.query('SELECT * FROM clientes', (err, resultados) => {
    if (err) return res.status(500).send(err);
    res.json(resultados);
  });
};

exports.crearCliente = (req, res) => {
  const { Numero_factura, Nombre_cliente, Identificacion, Telefono, Email, Direccion } = req.body;

  const sql = `INSERT INTO clientes (Numero_factura, Nombre_cliente, Identificacion, Telefono, Email, Direccion)
               VALUES (?, ?, ?, ?, ?, ?)`;

  db.query(sql, [Numero_factura, Nombre_cliente, Identificacion, Telefono, Email, Direccion], (err, result) => {
    if (err) {
      console.error("Error al insertar cliente:", err);
      return res.status(500).json({ mensaje: 'Error al registrar cliente', error: err });
    }
    res.status(201).json({ id: result.insertId, mensaje: 'Cliente registrado exitosamente' });
  });
};

exports.eliminarCliente = (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM clientes WHERE id_cliente = ?', [id], (err, result) => {
    if (err) {
      console.error("Error al eliminar cliente:", err);
      return res.status(500).json({ mensaje: 'Error al eliminar cliente', error: err });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Cliente no encontrado' });
    }

    res.status(200).json({ mensaje: 'Cliente eliminado exitosamente' });
  });
};

