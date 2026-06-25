const express = require("express");

const router = express.Router();

const Bill = require("../models/Bill");

router.post("/generate", async (req, res) => {
  try {
    const { customerName, items } = req.body;

    let subtotal = 0;

    const billItems = items.map((item) => {
      const total =
        item.quantity * item.price;

      subtotal += total;

      return {
        itemName: item.itemName,
        quantity: item.quantity,
        price: item.price,
        total,
      };
    });

    const gst = subtotal * 0.05;

    const grandTotal = subtotal + gst;

    const bill = await Bill.create({
      customerName,
      items: billItems,
      subtotal,
      gst,
      grandTotal,
    });

    res.status(201).json(bill);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Get All Bills
router.get("/", async (req, res) => {
  const bills = await Bill.find();

  res.json(bills);
});

module.exports = router;