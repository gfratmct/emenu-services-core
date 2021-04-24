const mongoose = require('mongoose');

const OrderScheme = new mongoose.Schema({
  token: { type: String, required: true, ref: 'users' },
  products: { type: Array, required: true, ref: 'products' },
  method: { type: String, required: true },
  amount: { type: String, required: true },
  nDesk: { type: mongoose.Types.ObjectId, required: true, ref: 'tables' },
  status: { type: Number, required: true, default: 0 }
  // price: { type: Number, required: true },
  // cons: { type: Boolean, required: false, default: false },
  // others: { type: Array, required: false, default: [] }
}, { timestamps: true });

const OrderColl = mongoose.model('orders', OrderScheme);
module.exports = OrderColl