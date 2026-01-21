const { DataTypes } = require("sequelize");
const sequelize = require("./index");

const Order = sequelize.define("Order", {
  productId: DataTypes.INTEGER,
  quantity: DataTypes.INTEGER,
  totalPrice: DataTypes.FLOAT,
  createdAt: DataTypes.DATE,
});

module.exports = Order;