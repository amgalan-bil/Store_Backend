const orderModel = require("../models/orderModel");

const createOrder = async (req, res) => {
  try {
    const { nameAndGrade, items, totalPrice, Paid } = req.body;
    const createOrder = await orderModel.create({
      nameAndGrade,
      items,
      totalPrice,
      Paid,
    });
    res.status(200).send(createOrder);
  } catch (err) {
    res.status(500).send(err);
    console.log(err);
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
