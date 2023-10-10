/**
 * What to improve?
 *  - Payments inside the app with stripe
 *  - Implement an invoice system
 *  - Improve UI/UX
 */

const cors = require('cors');
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');

const routes = require('./routes');
const config = require('./config/config')

let app = express();

// View engine setup
app.set('views', path.join(__dirname, '../resources/views'));
app.set('view engine', 'ejs');

app.use('/public', express.static(path.join(__dirname,'../public')));
app.use(express.json());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(cors());

require('dotenv').config();

// connect to db
const MONGO_URL = config.mongodb || 'mongodb://127.0.0.1:27017/emenu-core-services';

mongoose.connect(MONGO_URL);

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function () {
  // we're connected!
  console.log('CONNECTED TO DB');
  app.use(routes);
});

const portHttp = process.env.PORT || 5000;
app.listen(portHttp, () => { console.log('Log -> listen in 0.0.0.0:%d', portHttp) });