const express = require('express');
const router = express.Router();
const GroceryItem = require('../models/GroceryItem');

// Create: નવી વસ્તુ ઉમેરવા
router.post('/add', async (req, res) => {
  try {
    const newItem = new GroceryItem(req.body);
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read: બધી વસ્તુઓ જોવા
router.get('/', async (req, res) => {
  try {
    const items = await GroceryItem.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update: ક્વોન્ટિટી અપડેટ કરવા
router.put('/:id', async (req, res) => {
  try {
    const updatedItem = await GroceryItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete: વસ્તુ ડિલીટ કરવા
router.delete('/:id', async (req, res) => {
  try {
    await GroceryItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;