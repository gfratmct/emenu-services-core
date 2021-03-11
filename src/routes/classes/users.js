const express = require('express');
const router = express.Router();
const csrf = require('csurf');
const rateLimit = require('express-rate-limit');
const errorMiddleware = require('../../middleware/errors');
const csrfProtection = csrf({ cookie: true });

const { authMiddleware } = require('../../middleware/auth');

const authed = authMiddleware.authAssert({ checkIdAssigned: false, admin: false });

const { UserController } = require('../../controllers/users-controller');
const user = new UserController();

const limitLoginLogin = rateLimit({
	windowMs: 60 * 1000, // 1 hour
	max: 5,
	message: {
		status: 429,
		limiter: true,
		type: "error",
		message: "Too many login requests, please try again in an hour"
	}
}); 

//todo add csrfProtection
router.post('/user/create', errorMiddleware(authed), errorMiddleware(user.createUser));
router.post('/user/login', csrfProtection, limitLoginLogin, errorMiddleware(user.login));
router.get('/user/logout', errorMiddleware(user.logout));

module.exports = router;