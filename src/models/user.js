const mongoose = require('mongoose');
const md5 = require('md5');
const { saltPassword } = require('../config/config')

/**
 * @type {mongoose.Schema} 
 */
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  surname: { type: String, required: true  },
  email: { type: String, required: true },
  password: { type: String, required: true },
  token: { type: String, required: false, default: null },
  lastPayment: { type: Date, required: false, default: null },
  isAdmin: { type: Boolean, required: true, default: false },
  isStaff: { type: Boolean, required: true, default: false },
}, { timestamps: true });

UserSchema.pre('save', function (next) {
	if (this.isNew || this.isModified('password')) {
		const document = this;
    let password = md5(saltPassword+document.password); 
    document.password = password;
    next();
	} else {
		next();
	}
});

const UserColl = mongoose.model('users', UserSchema);
module.exports = UserColl