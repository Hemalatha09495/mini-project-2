const express = require("express");

const router = express.Router();

const MenuItem = require("../models/MenuItem");

// Add Menu Item
router.post("/", async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);

    res.status(201).json(item);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get Menu
router.get("/", async (req, res) => {
  const items = await MenuItem.find();

  res.json(items);
});

module.exports = router;