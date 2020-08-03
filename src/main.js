const express = require('express');
let router = express.Router();

const indexRouter = require('./routes/web');
const apiRouter = require('./routes/api');

router.use('/', indexRouter);
router.use('/api', apiRouter);

module.exports = router;
