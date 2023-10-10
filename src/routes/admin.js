const express = require('express');
const router = express.Router();

const {
	routerUsers
} = require('./classes/admin');

router.use(routerUsers);

module.exports = router;
