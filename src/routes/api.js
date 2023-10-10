const express = require('express');
const router = express.Router();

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
