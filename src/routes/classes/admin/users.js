const express = require('express');
const router = express.Router();
const csrf = require('csurf');
const errorMiddleware = require('../../../middleware/errors');
const csrfProtection = csrf({ cookie: true });

const { authMiddleware } = require('../../../middleware/auth');

const authed = authMiddleware.authAssert({ admin: true });

const { UserController } = require('../../../controllers/users-controller');
const user = new UserController();

//todo add csrfProtection
router.get('/user/all', csrfProtection, errorMiddleware(authed), errorMiddleware(user.getUsers));
router.get('/user/single/:id', csrfProtection, errorMiddleware(authed), errorMiddleware(user.singleUser));
router.post('/user/add', csrfProtection, errorMiddleware(authed), errorMiddleware(user.createUser));
router.post('/user/edit/:id', csrfProtection, errorMiddleware(authed), errorMiddleware(user.editUser));
router.post('/user/delete/:id', csrfProtection, errorMiddleware(authed), errorMiddleware(user.deleteUser));

module.exports = router;