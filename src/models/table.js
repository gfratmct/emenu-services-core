const mongoose = require('mongoose');

const TableScheme = mongoose.Schema({
	token: { type: String, required: true, ref: 'users' },
	name: { type: String, required: true },
	status: { type: String, required: true, enum: [0, 1], default: 0 },
	access_code: { type: String, required: true }
}, { timestamps: true });

const TableColl = mongoose.model('tables', TableScheme);
module.exports = TableColl;