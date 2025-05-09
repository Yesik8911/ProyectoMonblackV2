const express = require('express');
const sequelize = require('./db');
const productosRoutes = require('./routes/productos');
const clientesRoutes = require('./routes/clientes'); // <-- nueva línea
require('dotenv').config();

const app = express();
app.use(express.json());

app.use('/api/productos', productosRoutes);
app.use('/api/clientes', clientesRoutes); // <-- nueva línea

const PORT = process.env.PORT || 3000;

sequelize.sync().then(() => {
  console.log('✅ Conectado a MySQL');
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  });
});
