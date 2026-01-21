const Product = require("../models/Product");

exports.getAll = () => Product.findAll();
exports.getById = (id) => Product.findByPk(id);
exports.save = (product, transaction) => product.save({ transaction });