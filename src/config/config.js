require('dotenv').config();

module.exports = {
  name: 'Delivery Application',
  author: 'Gabriele Lanzafame',
  email: 'gabriele.lanzafame03@gmail.com',
  version: '0.1.0 Alpha',
  website: 'http://www.lnzweb.it',
  saltPassword: process.env.SALT || 'NaCl',
  mongodb: process.env.MONGO_URL
};