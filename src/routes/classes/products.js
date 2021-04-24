const express = require('express');
const router = express.Router();
const errorMiddleware = require('../../middleware/errors');
const cors = require('cors');

const { authMiddleware } = require('../../middleware/auth');

const authedApi = authMiddleware.authAssert({ appTokenAccess: true });
const authedAdmin = authMiddleware.authAssert({ checkIdAssigned: true });

const { ProductsController } = require('../../controllers/products-controller');
const products = new ProductsController();
router.get('/products', cors(), errorMiddleware(authedAdmin), errorMiddleware(products.get));
router.get('/products/api', cors(), errorMiddleware(authedApi), errorMiddleware(products.get));
router.get('/products/api/cons', cors(), errorMiddleware(authedApi), errorMiddleware(products.getCons));
router.get('/products/category', cors(), errorMiddleware(authedApi), errorMiddleware(products.getByCat));
router.get('/products/get/:id', cors(), errorMiddleware(authedAdmin), errorMiddleware(products.getById));
router.post('/products/add', cors(), errorMiddleware(authedAdmin), errorMiddleware(products.add));
router.post('/products/edit/:id', cors(), errorMiddleware(authedAdmin), errorMiddleware(products.edit));
router.get('/products/remove/:id', cors(), errorMiddleware(authedAdmin), errorMiddleware(products.remove));

module.exports = router;