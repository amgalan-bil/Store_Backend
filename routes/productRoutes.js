const { Router } = require("express");

const {
  createProduct,
  getProduct,
} = require("../controllers/productController");
const productRoutes = Router();

productRoutes.get("/products", getProduct);
productRoutes.post("/products/create", createProduct);

module.exports = productRoutes;
