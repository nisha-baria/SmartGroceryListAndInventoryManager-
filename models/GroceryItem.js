const mongoose = require('mongoose');

const GroceryItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  category: { type: String, default: 'General' },
  expiryDate: { type: Date },
  minStockLevel: { type: Number, default: 2 },
  isBought: { type: Boolean, default: false }
});

module.exports = mongoose.model('GroceryItem', GroceryItemSchema);