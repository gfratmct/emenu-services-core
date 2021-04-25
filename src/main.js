const express = require('express');
let router = express.Router();

const indexRouter = require('./routes/web');
const apiRouter = require('./routes/api');
const apiAdminRouter = require('./routes/admin');

// normal users and admins
router.use('/', indexRouter);
// normal users
router.use('/api', apiRouter);
// admins
router.use('/api/admin', apiAdminRouter);

module.exports = router;
