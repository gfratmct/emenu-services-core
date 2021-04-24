const express = require('express');
const router = express.Router();
const cors = require('cors');
const errorMiddleware = require('../../middleware/errors');
const { authMiddleware } = require('../../middleware/auth');

const authedApi = authMiddleware.authAssert({ appTokenAccess: true });
const authedAdmin = authMiddleware.authAssert({ checkIdAssigned: true });

// informations frontend and backend
const { InformationsController } = require('../../controllers/informations-controller');
const info = new InformationsController();

router.get('/informations', cors(), errorMiddleware(authedApi), errorMiddleware(info.get));
router.get('/informations/admin', cors(), errorMiddleware(authedAdmin), errorMiddleware(info.get));
router.post('/informations/edit', cors(), errorMiddleware(authedAdmin), errorMiddleware(info.edit));

module.exports = router;