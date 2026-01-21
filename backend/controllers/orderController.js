const service = require("../services/orderService");

exports.placeOrder = async (req, res) => {
  const { productId, quantity } = req.body;
  const result = await service.placeOrder(productId, quantity);
  res.json(result);
};