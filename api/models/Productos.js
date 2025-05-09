const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Producto = sequelize.define('Productos', {
  nombre: DataTypes.STRING,
  precio: DataTypes.FLOAT,
  stock: DataTypes.INTEGER
});

module.exports = Producto;
