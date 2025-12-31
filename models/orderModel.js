const { mongoose, Schema } = require("mongoose");

const orderSchema = new Schema(
  {
    nameAndGrade: { type: String, required: true },
    items: [
      {
        productId: {
          type: mongoose.Types.ObjectId,
          ref: "Product",
          required: "true",
        },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true },
        name: { type: String, required: true },
      },
    ],
    totalPrice: { type: Number, required: true },
    Paid: { type: Boolean, required: true, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const orderModel = mongoose.model("Order", orderSchema);

module.exports = orderModel;
