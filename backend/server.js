const express = require('express');
const app = express();
const db = require('./db');
const cors = require('cors');
const port = 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
const productosRoutes = require('./routes/productos.routes');
app.use('/api/productos', productosRoutes);

const clientesRoutes = require('./routes/clientes.routes');
app.use('/api/clientes', clientesRoutes);

const ventasRoutes = require('./routes/ventas.routes');
app.use('/api/ventas', ventasRoutes);

const detalleVentaRoutes = require('./routes/detalleventa.routes');
app.use('/api/detalleventa', detalleVentaRoutes);

const usuariosRoutes = require('./routes/usuarios.routes');
app.use('/api/usuarios', usuariosRoutes);

// Puerto
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en el puerto ${PORT}`);
});
