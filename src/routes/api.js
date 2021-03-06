const express = require('express');
let router = express.Router();

var csrf = require('csurf');
var cors = require('cors');
var rateLimit = require('express-rate-limit');

var errorMiddleware = require('../middleware/errors');

router.use((req, res, next) => {
  res.append('Access-Control-Allow-Origin', ['*']);
  res.append('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE');
  res.append('Access-Control-Allow-Headers', 'Content-Type, apitoken');
  next();
});

// setup route middlewares
var csrfProtection = csrf({ cookie: true });

// rate limit middleware


// informations frontend and backend
const { InformationsController } = require('../controllers/informations-controller');
const info = new InformationsController();
router.get('/informations', cors(), errorMiddleware(info.get));
router.post('/informations/edit', cors(), errorMiddleware(info.edit));

const { UserController } = require('../controllers/users-controller');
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

// router.post('/user/create', csrfProtection, user.createUser);
router.post('/user/login', csrfProtection, limitLoginLogin, errorMiddleware(user.login));
router.get('/user/logout', errorMiddleware(user.logout));

// products
const { ProductsController } = require('../controllers/products-controller');
const products = new ProductsController();
router.get('/products', cors(), errorMiddleware(products.get));
router.get('/products/category', cors(), errorMiddleware(products.getByCat));
router.get('/products/get/:id', cors(), errorMiddleware(products.getById));
router.post('/products/add', cors(), errorMiddleware(products.add));
router.post('/products/edit/:id', cors(), errorMiddleware(products.edit));
router.get('/products/remove/:id', cors(), errorMiddleware(products.remove));

// categories
const { CategoriesController } = require('../controllers/categories-controller');
const categories = new CategoriesController();
router.get('/categories', cors(), errorMiddleware(categories.get));
router.post('/categories/add', cors(), errorMiddleware(categories.add));
router.get('/categories/remove/:id', cors(), errorMiddleware(categories.remove));

// notes
const { NotesController } = require('../controllers/notes-controller');
const notes = new NotesController();
router.get('/notes', cors(), errorMiddleware(notes.get));
router.post('/notes/add', cors(), errorMiddleware(notes.add));
router.get('/notes/remove/:id', cors(), errorMiddleware(notes.remove));

// // orders
const { OrdersController } = require('../controllers/orders-controller');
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

router.get('/orders', cors(), errorMiddleware(order.get));
router.get('/orders/checked', cors(), errorMiddleware(order.checked));
router.post('/orders/add', cors(), limitAddOrder, errorMiddleware(order.add));
router.get('/orders/by/:id', cors(), errorMiddleware(order.getId));
router.get('/orders/check/:id', cors(), errorMiddleware(order.check));
router.get('/orders/delete/:id', cors(), errorMiddleware(order.delete));

module.exports = router;
