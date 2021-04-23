const express = require('express');
const router = express.Router();

const cors = require('cors');
const rateLimit = require('express-rate-limit');
const errorMiddleware = require('../../middleware/errors');

const { authMiddleware } = require('../../middleware/auth');

const authedApi = authMiddleware.authAssert({ appTokenAccess: true });
const authedAdmin = authMiddleware.authAssert({ checkIdAssigned: true });

const { OrdersController } = require('../../controllers/orders-controller');
const order = new OrdersController();

const limitAddOrder = rateLimit({
	windowMs: 30 * 1000, // 1 hour
	max: 5,
	message: {
		status: 429,
		limiter: true,
		type: "error",
		message: "Too many order requests, please try again in an 30 mins"
	}
});

router.get('/orders', cors(), errorMiddleware(authedAdmin), errorMiddleware(order.get));
router.get('/orders/checked', cors(), errorMiddleware(authedAdmin), errorMiddleware(order.checked));
router.get('/orders/doing', cors(), errorMiddleware(authedAdmin), errorMiddleware(order.doing));
router.post('/orders/add', cors(), limitAddOrder, errorMiddleware(authedApi), errorMiddleware(order.add));
router.get('/orders/by/:id', cors(), errorMiddleware(authedAdmin), errorMiddleware(order.getId));
router.get('/orders/check/:id', cors(), errorMiddleware(authedAdmin), errorMiddleware(order.check));
router.get('/orders/todo/:id', cors(), errorMiddleware(authedAdmin), errorMiddleware(order.checkTodo));
router.get('/orders/doing/:id', cors(), errorMiddleware(authedAdmin), errorMiddleware(order.checkDoing));
router.get('/orders/delete/:id', cors(), errorMiddleware(authedAdmin), errorMiddleware(order.delete));

module.exports = router;