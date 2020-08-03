const express = require('express');
const session = require('express-session');
const ejs = require('ejs');
const pdf = require('html-pdf');
const path = require('path');
let router = express.Router();

router.use(session({
  secret: '_user',
  saveUninitialized: true,
  resave: true,
}));

var csrf = require('csurf');
var csrfProtection = csrf({ cookie: true })

router.get('/', (req, res, next) => {
  if ( !req.session._id )
    return res.redirect('/login');

  res.render('home', { csrf: '', namePage: 'Admin Page' });

  next();
});

// router.get('/new-user', csrfProtection, (req, res, next) => {
//   if ( !req.session._id || !req.session.isAdmin )
//     return res.redirect('/login');

//   res.render('newuser', { csrf: req.csrfToken(), namePage: 'New User Page' });

//   next();
// });

router.get('/login', csrfProtection, (req, res, next) => {
  if ( req.session._id )
    return res.redirect('/');
  
  res.render('home', { csrf: req.csrfToken(), namePage: 'Login Page' });

  next();
});

router.get('/products', (req, res, next) => {
  if ( !req.session._id )
    return res.redirect('/login');
  
  res.render('home', { csrf: '', namePage: 'List Products' });

  next();
});

router.get('/products/add', (req, res, next) => {
  if ( !req.session._id )
    return res.redirect('/login');
  
  res.render('home', { csrf: '', namePage: 'Add Product' });

  next();
});

router.get('/products/edit/:id', (req, res, next) => {
  if ( !req.session._id )
    return res.redirect('/login');
  
  res.render('home', { csrf: '', namePage: 'Modifica Prodotto' });

  next();
});

router.get('/ordini', (req, res, next) => {
  if ( !req.session._id )
    return res.redirect('/login');
  
  res.render('home', { csrf: '', namePage: 'Ordini' });

  next();
});

router.get('/order/:id', (req, res, next) => {
  if ( !req.session._id )
    return res.redirect('/login');
  
  res.render('home', { csrf: '', namePage: 'Check Order' });

  next();
});

router.get('/categorie', (req, res, next) => {
  if ( !req.session._id )
    return res.redirect('/login');
  
  res.render('home', { csrf: '', namePage: 'Categorie' });

  next();
});


// router.get('/order/pdf/:id', (req, res, next) => {
//   if ( !req.session._id )
//     return res.redirect('/login');

//   let order = new Order();
//   order.findOne({ _id: ObjectId(req.params.id) }, result => {
//     // get data of order
//     let dataOrder = JSON.parse(result.cart); // cart data
//     let dataClient = { // client data
//       id: result._id,
//       name: result.name,
//       tot: result.tot,
//       postazione: result.postazione,
//       mode: result.mode,
//       date: result.dateOrder
//     };

//     ejs.renderFile(path.join(__dirname, '../../resources/views/pdf-order-template.ejs'), { data: dataOrder, client: dataClient}, (err, data) => {
//       if (err) throw err;
  
//       let namePdf = 'ordine_'+dataClient.id+'_'+dataClient.date+'.pdf';
//       pdf.create(data).toFile(path.join(__dirname, '../../public/pdfs/'+namePdf), function(err, data) {
//         if (err) throw err;
        
//         const file = `${__dirname}/../../public/pdfs/${namePdf}`;
//         res.download(file);
//       });
//     });
//   });
// });

module.exports = router;
