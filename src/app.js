const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const main = require('./main');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const config = require('./config/config')
const cors = require('cors');

let app = express();

// View engine setup
app.set('views', path.join(__dirname, '../resources/views'));
app.set('view engine', 'ejs');

app.use('/public', express.static(path.join(__dirname,'../public')));
app.use(express.json());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

require('dotenv').config();

// connect to db
const MONGO_URL = config.mongodb || 'mongodb://127.0.0.1:27017/dmbackend';
console.log(MONGO_URL);

mongoose.connect(MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  useFindAndModify: false
});

const db = mongoose.connection;


// TODO RESTART SERVER ON ERROR?
db.on('error', console.error.bind(console, 'connection error:'));

db.once('open', function () {
  // we're connected!
  console.log('CONNECTED TO DB');
  app.use(cors());
  app.use(main);
});

const portHttp = process.env.PORT || 4000;
app.listen(portHttp, () => {
  console.log('Log -> listen in http://localhost:%d\n', portHttp);
});