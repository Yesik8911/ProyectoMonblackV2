const express = require('express');
const cors = require('cors');
const app = express();
const db = require('./db');
const clientesRoutes = require('./routes/clientes.routes');

app.use(cors());
app.use(express.json());

app.use('/api/clientes', clientesRoutes);

app.listen(3001, () => {
  console.log('🚀 Servidor backend en http://localhost:3001');
});
