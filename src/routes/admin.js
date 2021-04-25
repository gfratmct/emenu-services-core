const express = require('express');
const router = express.Router();

router.use((req, res, next) => {
  res.append('Access-Control-Allow-Origin', ['*']);
  res.append('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE');
  res.append('Access-Control-Allow-Headers', 'Content-Type, apitoken');
  next();
});

const {
	routerUsers
} = require('./classes/admin');

router.use(routerUsers);

module.exports = router;
