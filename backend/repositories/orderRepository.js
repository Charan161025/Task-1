const Order = require("../models/Order");

exports.create = (data, transaction) => {
  return Order.create(data, { transaction });
};