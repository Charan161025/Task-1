const sequelize = require("../models");
const productRepo = require("../repositories/productRepository");
const orderRepo = require("../repositories/orderRepository");

exports.placeOrder = async (productId, quantity) => {
  const transaction = await sequelize.transaction();

  try {
    const product = await productRepo.getById(productId);

    if (!product) {
      await transaction.rollback();
      return "Product not found";
    }

    if (product.stock < quantity) {
      await transaction.rollback();
      return "Insufficient stock";
    }

    product.stock -= quantity;
    await productRepo.save(product, transaction);

    await orderRepo.create({
      productId,
      quantity,
      totalPrice: product.price * quantity,
      createdAt: new Date(),
    }, transaction);

    await transaction.commit();
    return "Order placed successfully";
  } catch {
    await transaction.rollback();
    return "Order failed";
  }
};