const orderModel = require("../models/orderModel");
const productModel = require("../models/productModel");

const createOrder = async (req, res) => {
  try {
    const { nameAndGrade, items, totalPrice } = req.body;

    // 1️⃣ Update product quantities
    for (const item of items) {
      const product = await productModel.findById(item.productId);

      if (!product) {
        return res.status(404).send(`Product not found: ${item.productId}`);
      }

      // Prevent negative stock
      if (product.quantity < item.quantity) {
        return res.status(400).send(`Not enough stock for ${product.name}`);
      }

      product.quantity -= item.quantity;
      await product.save();
    }

    const createdOrder = await orderModel.create({
      nameAndGrade,
      items,
      totalPrice,
    });

    res.status(200).send(createdOrder);
  } catch (err) {
    console.error(err);
    res.status(500).send(err);
  }
};

const getOrder = async (req, res) => {
  try {
    const orders = await orderModel.find();
    res.status(200).send(orders);
  } catch (err) {
    res.status(500).send(err);
  }
};

module.exports = { createOrder, getOrder };
