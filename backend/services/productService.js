const repo = require("../repositories/productRepository");

exports.getProducts = async () => {
  return await repo.getAll();
};