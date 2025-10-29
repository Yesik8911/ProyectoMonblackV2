const express = require('express');
const router = express.Router();
const db = require('../db');

// Registrar usuario
router.post('/registrar', (req, res) => {
  const { nombre, correo, contraseña, rol, tipoDocumento, numero, aprobacionDatos, notificaciones } = req.body;

  const sql = `
    INSERT INTO usuarios 
    (nombre, correo, contraseña, rol, tipo_documento, numero_documento, aprobacion_datos, notificaciones)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(sql, [nombre, correo, contraseña, rol, tipoDocumento, numero, aprobacionDatos, notificaciones], (err, result) => {
    if (err) {
      console.error('❌ Error al registrar usuario:', err);
      return res.status(500).json({ error: 'Error al registrar el usuario' });
    }
    res.status(200).json({ mensaje: '✅ Usuario registrado con éxito' });
  });
});

// Obtener todos los usuarios
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM usuarios';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error al obtener usuarios:', err);
      return res.status(500).json({ error: 'Error al obtener los usuarios' });
    }
    res.json(results);
  });
});

// Eliminar usuario
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM usuarios WHERE id = ?';
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error('Error al eliminar usuario:', err);
      return res.status(500).json({ error: 'Error al eliminar el usuario' });
    }
    res.json({ mensaje: 'Usuario eliminado' });
  });
});

// Login de usuario
router.post('/login', (req, res) => {
  const { correo, contraseña } = req.body;

  const sql = 'SELECT * FROM usuarios WHERE correo = ? AND contraseña = ?';
  db.query(sql, [correo, contraseña], (err, results) => {
    if (err) {
      console.error('Error en el login:', err);
      return res.status(500).json({ error: 'Error en el servidor' });
    }

    if (results.length > 0) {
      res.status(200).json({ mensaje: '✅ Inicio de sesión exitoso', usuario: results[0] });
    } else {
      res.status(401).json({ error: '❌ Credenciales incorrectas' });
    }
  });
});

module.exports = router;

