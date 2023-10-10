const express = require('express');
let router = express.Router();

const indexRouter = require('./web');
const apiRouter = require('./api');
const apiAdminRouter = require('./admin');

router.use('/', indexRouter);
router.use('/api', apiRouter);
router.use('/api/admin', apiAdminRouter);

module.exports = router;