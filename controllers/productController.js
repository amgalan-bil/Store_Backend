const productModel = require("../models/productModel");

const createProduct = async (req, res) => {
  try {
    const body = req.body;
    const { name, price, quantity, imageUrl, category } = body;

    const createProduct = await productModel.create({
      name,
      price,
      quantity,
      imageUrl,
      category,
    });
    res.status(200).send(createProduct);
  } catch (err) {
    console.log(err);
  }
};

const getProduct = async (req, res) => {
  try {
    const product = await productModel.find();
    res.status(200).send(product);
  } catch (err) {
    res.status(500).send(err);
    console.log(err);
  }
};

module.exports = { createProduct, getProduct };
