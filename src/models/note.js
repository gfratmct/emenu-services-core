const mongoose = require('mongoose');

const NoteScheme = new mongoose.Schema({
  token: { type: String, required: true, ref: 'users' },
  name: { type: String, required: true }
}, { timestamps: true });

const NoteColl = mongoose.model('notes', NoteScheme);
module.exports = NoteColl;