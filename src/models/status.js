const mongoose = require('mongoose');

const StatusScheme = new mongoose.Schema({
  token: { type: String, required: true, ref: 'users' },
  statusBar: { type: Boolean, required: true, default: false },
  statusOrder: { type: Boolean, required: true, default: false },
  statusRestaurant: { type: Boolean, required: true, default: false }
}, { timestamps: true });

const StatusColl = mongoose.model('status', StatusScheme);
module.exports = StatusColl;