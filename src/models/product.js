const mongoose = require('mongoose');

/**
 * @type {mongoose.Schema} 
 */
const ProductScheme = new mongoose.Schema({
  token: { type: String, required: true, ref: 'users' },
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  categoryId: { type: mongoose.Types.ObjectId, required: true, ref: 'categories' },
  cons: { type: Boolean, required: true, default: false },
  others: { type: Array, required: true, default: [] }
}, { timestamps: true });

const ProductColl = mongoose.model('products', ProductScheme);
module.exports = ProductColl