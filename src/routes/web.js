const express = require('express');
const session = require('express-session');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const errorMiddleware = require('../middleware/errors');

const authed = authMiddleware.authAssert({ checkIdAssigned: true });
const authedAdmin = authMiddleware.authAssert({ admin: true });

router.use(session({
  secret: '_user',
  saveUninitialized: true,
  resave: true,
}));

var csrf = require('csurf');
var csrfProtection = csrf({ cookie: true })

const PanelRoutes = {
  home: async (req, res, next) => {
		if ( !req.session._id )
      return res.redirect('/login'); 

    res.render('home', { csrf: '', namePage: 'Pannello amministrazione' });
  },

  login: async (req, res) => {
    if ( req.session._id )
      return res.redirect('/'); 

    res.render('home', { csrf: req.csrfToken(), namePage: 'Pagina d\'Accesso' });
  },

  products: async (req, res) => {
    res.render('home', { csrf: '', namePage: 'Lista Prodotti' });
  },

  productsAdd: async (req, res) =>  {
    res.render('home', { csrf: '', namePage: 'Aggiungi Prodotto' });
  },

  productsEdit: async (req, res) => {
    res.render('home', { csrf: '', namePage: 'Modifica Prodotto' });
  },

	tables: async (req, res) => {
    res.render('home', { csrf: '', namePage: 'Lista Tavoli' });
  },

  tableAdd: async (req, res) =>  {
    res.render('home', { csrf: '', namePage: 'Aggiungi Tavolo' });
  },

  tableEdit: async (req, res) => {
    res.render('home', { csrf: '', namePage: 'Modifica Tavolo' });
  },

  orders: async (req, res) => {
    res.render('home', { csrf: '', namePage: 'Ordini' });
  },

  singleOrders: async (req, res) => {
    res.render('home', { csrf: '', namePage: 'Controlla Ordine' });
  },

  categories: async (req, res) => {
    res.render('home', { csrf: '', namePage: 'Categorie' });
  },
	
	services: async (req, res) => {
    res.render('home', { csrf: '', namePage: 'Servizi' });
  },

	users: async (req, res) => {
    res.render('home', { csrf: '', namePage: 'Servizi' });
  },

	userAdd: async (req, res) => {
    res.render('home', { csrf: '', namePage: 'Servizi' });
  },

	userEdit: async (req, res) => {
    res.render('home', { csrf: '', namePage: 'Servizi' });
  },

	auth: async (req, res) => {
		res.send({ id: req.session._id ? req.session._id : false, data: req.session._id ? req.session : null  });
	}
}

router.get('/', errorMiddleware(PanelRoutes.home));
router.get('/login', csrfProtection, errorMiddleware(PanelRoutes.login));
router.get('/auth', errorMiddleware(PanelRoutes.auth));

// normal users
router.get('/products', errorMiddleware(authed), errorMiddleware(PanelRoutes.products));
router.get('/products/add', errorMiddleware(authed), errorMiddleware(PanelRoutes.productsAdd));
router.get('/products/edit/:id', errorMiddleware(authed), errorMiddleware(PanelRoutes.productsEdit));
router.get('/tables', errorMiddleware(authed), errorMiddleware(PanelRoutes.tables));
router.get('/tables/add', errorMiddleware(authed), errorMiddleware(PanelRoutes.tableAdd));
router.get('/tables/edit/:id', errorMiddleware(authed), errorMiddleware(PanelRoutes.tableEdit));
router.get('/orders', errorMiddleware(authed), errorMiddleware(PanelRoutes.orders));
router.get('/orders/:id', errorMiddleware(authed), errorMiddleware(PanelRoutes.singleOrders));
router.get('/categories', errorMiddleware(authed), errorMiddleware(PanelRoutes.categories));
router.get('/services', errorMiddleware(authed), errorMiddleware(PanelRoutes.services));

// staff
router.get('/admin/users', errorMiddleware(authedAdmin), errorMiddleware(PanelRoutes.users));
router.get('/admin/users/add', errorMiddleware(authedAdmin), errorMiddleware(PanelRoutes.userAdd));
router.get('/admin/users/edit/:id', errorMiddleware(authedAdmin), errorMiddleware(PanelRoutes.userEdit));

module.exports = router;
