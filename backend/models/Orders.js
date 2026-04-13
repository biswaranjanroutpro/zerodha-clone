const { Schema, model } = require("mongoose");

const orders = new Schema({
  name: {
    type: String,
    required: true,
  },
  qty: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  mode: {
    type: String,
    required: true,
  },
});

// Model
const Order = model("Order", orders);

module.exports = Order;
