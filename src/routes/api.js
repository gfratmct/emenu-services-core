const express = require('express');
let router = express.Router();

var csrf = require('csurf');
var cors = require('cors');

router.use((req, res, next) => {
  res.append('Access-Control-Allow-Origin', ['*']);
  res.append('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE');
  res.append('Access-Control-Allow-Headers', 'Content-Type, apitoken');
  next();
});

// setup route middlewares
var csrfProtection = csrf({ cookie: true });


// informations frontend and backend
const { InformationsController } = require('../controllers/informations-controller');
const info = new InformationsController();
router.get('/informations', cors(), info.get);
router.post('/informations/edit', cors(), info.edit);

const { UserController } = require('../controllers/users-controller');
const user = new UserController();

// router.post('/user/create', csrfProtection, user.createUser);
router.post('/user/login', csrfProtection, user.login);
router.get('/user/logout', user.logout);

// products
const { ProductsController } = require('../controllers/products-controller');
const products = new ProductsController();
router.get('/products', cors(), products.get);
router.get('/products/category', cors(), products.getByCat);
router.get('/products/get/:id', cors(), products.getById);
router.post('/products/add', cors(), products.add);
router.post('/products/edit/:id', cors(), products.edit);
router.get('/products/remove/:id', cors(), products.remove);

// categories
const { CategoriesController } = require('../controllers/categories-controller');
const categories = new CategoriesController();
router.get('/categories', cors(), categories.get);
router.post('/categories/add', cors(), categories.add);
router.get('/categories/remove/:id', cors(), categories.remove);

// notes
const { NotesController } = require('../controllers/notes-controller');
const notes = new NotesController();
router.get('/notes', cors(), notes.get);
router.post('/notes/add', cors(), notes.add);
router.get('/notes/remove/:id', cors(), notes.remove);

// // orders
const { OrdersController } = require('../controllers/orders-controller');
const order = new OrdersController();
router.get('/orders', cors(), order.get);
router.get('/orders/checked', cors(), order.checked);
router.post('/orders/add', cors(), order.add);
router.get('/orders/by/:id', cors(), order.getId);
router.get('/orders/check/:id', cors(), order.check);
router.get('/orders/delete/:id', cors(), order.delete);

module.exports = router;
