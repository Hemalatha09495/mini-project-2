const mongoose = require("mongoose");

const billSchema = new mongoose.Schema(
  {
    customerName: String,

    items: [
      {
        itemName: String,
        quantity: Number,
        price: Number,
        total: Number,
      },
    ],

    subtotal: Number,

    gst: Number,

    grandTotal: Number,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Bill",
  billSchema
);