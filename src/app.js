const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const main = require('./main');
const bodyParser = require('body-parser');

let app = express();

// View engine setup
app.set('views', path.join(__dirname, '../resources/views'));
app.set('view engine', 'ejs');

app.use('/public', express.static(path.join(__dirname,'../public')));
app.use(express.json());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(main);

let portHttp = process.env.PORT || 4000;
app.listen(portHttp, () => {
  console.log('Log -> listen in http://localhost:%d\n', portHttp);
});