const express = require('express');
const router = express.Router();

const cors = require('cors');
const errorMiddleware = require('../../middleware/errors');

const { authMiddleware } = require('../../middleware/auth');

const authedApi = authMiddleware.authAssert({ appTokenAccess: true });
const authedAdmin = authMiddleware.authAssert({ checkIdAssigned: true });

const { TablesController } = require('../../controllers/tables-controller');
const table = new TablesController();

router.get('/tables', cors(), errorMiddleware(authedAdmin), errorMiddleware(table.getTables))
router.get('/tables/api', cors(), errorMiddleware(authedApi), errorMiddleware(table.getTablesApis))
router.get('/tables/not-available', cors(), errorMiddleware(authedAdmin), errorMiddleware(table.getTableNotAvailable))
router.get('/tables/single/:id', cors(), errorMiddleware(authedAdmin), errorMiddleware(table.getSingleTable))
router.post('/tables/add', cors(), errorMiddleware(authedAdmin), errorMiddleware(table.addTable))
router.post('/tables/edit/:id', cors(), errorMiddleware(authedAdmin), errorMiddleware(table.editTable))
router.get('/tables/remove/:id', cors(), errorMiddleware(authedAdmin), errorMiddleware(table.deleteTable))

module.exports = router;