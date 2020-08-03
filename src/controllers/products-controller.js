const mysql = require('mysql');
const { database, token } = require('../config/config');

const conn = mysql.createConnection({
  host: database.host,
  user: database.user,
  password: database.password,
  database: database.db,
  socketPath: database.socket
});

class ProductsController {
  constructor () {
    this.get = this.get.bind(this);
    this.getByCat = this.getByCat.bind(this);
    this.getById = this.getById.bind(this);
    this.remove = this.remove.bind(this);
    this.add = this.add.bind(this);
    this.edit = this.edit.bind(this);
  }

  get(req, res, next) {
    if ( req.headers.apitoken == undefined && !req.session._id ) return res.json({ error: 'Token not found', ok: false });

    let token = req.headers.apitoken;
    if( req.session._id ) token = req.session.token;

    // queries
    let sql = '';
    // TODO: Fix SQL Injection fall
    if ( req.query.cons != null && req.query.cons != '' ) sql = "SELECT * FROM products WHERE cons=1 AND token = \""+token+"\"";
    else sql = "SELECT * FROM products WHERE token = \""+token+"\"";

    conn.query(sql, function(error, result) {
      if (error) throw error;
      return res.json(result);
    });
  }

  getByCat(req, res, next) {
    if ( req.headers.apitoken == undefined && !req.session._id ) return res.json({ error: 'Token not found', ok: false });

    let token = req.headers.apitoken;
    if( req.session._id ) token = req.session.token;

    conn.query("SELECT * FROM products WHERE category LIKE ? AND token = ?", [ req.query.cat, token ], function(error, result) {
      if (error) throw error;
      return res.json(result);
    });
  }

  getById(req, res, next) {
    if ( !req.session._id ) return res.redirect('/login');

    conn.query("SELECT * FROM products WHERE id = ? AND token = ?", [ req.params.id, req.session.token ], function(error, result) {
      if (error) throw error;
      return res.json(result);
    });
  }

  remove(req, res, next) {
    if ( !req.session._id ) return res.redirect('/login');

    conn.query("DELETE FROM products WHERE id = ? AND token = ", [ req.params.id, req.session.token ], function(error, result) {
      if (error) throw error;
      return res.redirect('/products');
    });
  }

  add(req, res) {
    if ( !req.session._id ) return res.redirect('/login');
    console.log(req.body.aggiunte);

    let aggiunte = JSON.stringify(req.body.aggiunte);

    conn.query("INSERT INTO products values(NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [ 
      req.session.token,
      req.body.name,
      req.body.info,
      req.body.price,
      req.body.cat,
      req.body.cons == 'on' ? 1 : 0,
      aggiunte.split(),
      new Date().toISOString().slice(0,10),
      new Date().toISOString().slice(0,10)
    ], function(error, result) {
      if (error) throw error;
      if ( result ) {
        return res.json({ ok: true });
      }
      return res.json({ ok: false });
    });
  }

  edit(req, res, next) {
    if ( !req.session._id ) return res.redirect('/login');

    let aggiunte = JSON.stringify(req.body.aggiunte);

    conn.query("UPDATE products SET name = ?, price = ?, description = ?, cons = ?, category = ?, aggiunte = ?, updated_at = ? WHERE id = ? AND token = ?", [ 
      req.body.name,
      req.body.price,
      req.body.description,
      req.body.cons ? 1 : 0,
      req.body.category,
      aggiunte.split(),
      new Date().toISOString().slice(0,10),
      req.params.id,
      req.session.token,
    ], function(error, result) {
      if (error) throw error;
      if ( result ) {
        return res.json({ ok: true });
      }
      return res.json({ ok: false });
    });
  }
}

module.exports.ProductsController = ProductsController;