const service = require("../services/productService");

exports.getProducts = async (req, res) => {
  const products = await service.getProducts();
  res.json(products);
};