const express = require("express");
const cors = require("cors");
const sequelize = require("./models");
const Product = require("./models/Product");

const productController = require("./controllers/productController");
const orderController = require("./controllers/orderController");

const app = express();
app.use(cors());
app.use(express.json());


app.get("/products", productController.getProducts);
app.post("/orders", orderController.placeOrder);

(async () => {
  await sequelize.sync({ force: true });

  
  await Product.bulkCreate([
    { name: "Apple", price: 10, stock: 10 },
    { name: "Milk", price: 25, stock: 5 },
    { name: "Banana", price: 5, stock: 20 },
  ]);

  app.listen(3000, () => {
    console.log("Backend running at http://localhost:3000");
  });
})();