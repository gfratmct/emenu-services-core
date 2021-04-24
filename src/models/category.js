const mongoose = require('mongoose');

/**
 * @type {mongoose.Schema} 
 */
const CategoryScheme = new mongoose.Schema({
  token: { type: String, required: true, ref: 'users' },
  name: { type: String, required: true  }
}, { timestamps: true });

const CategoryColl = mongoose.model('categories', CategoryScheme);
module.exports = CategoryColl