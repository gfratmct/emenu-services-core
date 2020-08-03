const mysql = require('mysql');
const { database, token } = require('../config/config');

const conn = mysql.createConnection({
  host: database.host,
  user: database.user,
  password: database.password,
  database: database.db,
  socketPath: database.socket
});

class CategoriesController {
  constructor () {
    this.get = this.get.bind(this);
    this.remove = this.remove.bind(this);
    this.add = this.add.bind(this);
  }

  get(req, res, next) {
    if ( req.headers.apitoken == undefined && !req.session._id ) return res.json({ error: 'Token not found', ok: false });

    let token = req.headers.apitoken;
    if( req.session._id ) token = req.session.token;

    // queries
    conn.query('SELECT * FROM categories WHERE token = ?', [token], function(error, result) {
      if (error) throw error;
      return res.json(result);
    });
  }

  remove(req, res, next) {
    if ( !req.session._id ) return res.redirect('/login');

    conn.query("DELETE FROM categories WHERE id = ? AND token = ? ", [ req.params.id, req.session.token ], function(error, result) {
      if (error) throw error;
      return res.redirect('/categorie');
    });
  }

  add(req, res) {
    if ( !req.session._id ) return res.redirect('/login');

    conn.query("INSERT INTO categories VALUES (NULL, ?, ?, ?)", [ 
      req.session.token,
      req.body.category,
      new Date().toISOString().slice(0,10)
    ], function(error, result) {
      if (error) throw error;
      if ( result ) {
        return res.json({ ok: true });
      }
      return res.json({ ok: false });
    });
  }
}

module.exports.CategoriesController = CategoriesController;