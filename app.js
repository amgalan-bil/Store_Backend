const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());

const productRouter = require("./routes/productRoutes");
const orderRouter = require("./routes/orderRoutes");

app.use(productRouter);
app.use(orderRouter);

module.exports = app;
