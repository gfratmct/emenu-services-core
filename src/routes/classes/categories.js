const express = require('express');
const router = express.Router();
const cors = require('cors');
const errorMiddleware = require('../../middleware/errors');
const { authMiddleware } = require('../../middleware/auth');

const authedApi = authMiddleware.authAssert({ appTokenAccess: true });
const authedAdmin = authMiddleware.authAssert({ checkIdAssigned: true });

const { CategoriesController } = require('../../controllers/categories-controller');
const categories = new CategoriesController();
router.get('/categories', cors(), errorMiddleware(authedAdmin), errorMiddleware(categories.get));
router.get('/categories/api', cors(), errorMiddleware(authedApi), errorMiddleware(categories.get));
router.post('/categories/add', cors(), errorMiddleware(authedAdmin), errorMiddleware(categories.add));
router.get('/categories/remove/:id', cors(), errorMiddleware(authedAdmin), errorMiddleware(categories.remove));

module.exports = router;