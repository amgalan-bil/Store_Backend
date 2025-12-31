const { Router } = require("express");

const { createOrder, getOrder } = require("../controllers/orderController");

const orderRoutes = Router();

orderRoutes.get("/orders", getOrder);
orderRoutes.post("/orders/create", createOrder);

module.exports = orderRoutes;
