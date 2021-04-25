const express = require('express');
const router = express.Router();

router.use((req, res, next) => {
  res.append('Access-Control-Allow-Origin', ['*']);
  res.append('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE');
  res.append('Access-Control-Allow-Headers', 'Content-Type, apitoken');
  next();
});

const {
	routerCategories,
	routerInformations,
	routerNotes,
	routerOrders,
	routerProducts,
	routerUsers,
	routerTables
} = require('./classes');

router.use(routerCategories);
router.use(routerInformations);
router.use(routerNotes);
router.use(routerOrders);
router.use(routerProducts);
router.use(routerUsers);
router.use(routerTables);

module.exports = router;
