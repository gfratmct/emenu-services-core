const mysql = require('mysql');
const { database, token } = require('../config/config');

const conn = mysql.createConnection({
  host: database.host,
  user: database.user,
  password: database.password,
  database: database.db,
  socketPath: database.socket
});

class OrdersController {
  constructor () {
    this.get = this.get.bind(this);
    this.getId = this.getId.bind(this);
    this.checked = this.checked.bind(this);
    this.add = this.add.bind(this);
    this.check = this.check.bind(this);
    this.delete = this.delete.bind(this);
  }

  get(req, res, next) {
    if ( !req.session._id ) return res.redirect('/login');

    // queries
    conn.query('SELECT * FROM orders WHERE status = 0 AND token = ?', [req.session.token], function(error, result) {
      if (error) throw error;
      return res.json(result);
    });
  }

  checked(req, res, next) {
    if ( !req.session._id ) return res.redirect('/login');

    conn.query("SELECT * FROM orders WHERE status = 1 AND token = ?", [req.session.token], function(error, result) {
      if (error) throw error;
      return res.json(result);
    });
  }

  getId(req, res, next) {
    if ( !req.session._id ) return res.redirect('/login');

    conn.query("SELECT * FROM orders WHERE id = ? AND token = ?", [req.params.id, req.session.token], function(error, result) {
      if (error) throw error;
      return res.json(result);
    });
  }

  canAddOrders(token, callback) {
    conn.query("SELECT * FROM informations WHERE id = 1 AND token = ?", [token], function(error, result) {
      if (error) throw error;
      if ( result[0].statusOrder == 0 || result[0].statusOrder == false ) {
        return callback(null, false);
      } 
      return callback(token,true);
    });
  }

  add(req, res, next) {
    // if is invalid key token block oreders
    if ( req.headers.apitoken == undefined && !req.session._id ) return res.json({ error: 'Token not found', ok: false });

    var token = req.headers.apitoken;
    
    this.canAddOrders(token, (token, result) => {
      if (result) {
        let cart = JSON.stringify(req.body.cart);
        if ( req.body.tavolo.length <= 0 || req.body.method.length <= 0 ) return res.status(200).json({ ok: false, msg: 'Tutti i campi sono obbligatori' });

        conn.query("INSERT INTO orders VALUES (NULL, ?, ?, ?, ?, ?, ?, ?)", [
          token,
          cart.split(),
          req.body.method,
          req.body.tot,
          req.body.tavolo,
          0,
          new Date().toISOString().slice(0,10) + ' ' + new Date().getHours().toString()+':'+new Date().getMinutes().toString()+':'+new Date().getSeconds().toString()
        ], function(error, result) {
          if (error) throw error;

          if ( result ) return res.json({ ok: true, msg: 'Ordine eseguito!' });
          return res.json({ ok: false, msg: 'Errore sconosciuto, riprovare dopo.' });
        });

        return ;
      }

      return res.json({ ok: false, msg: 'Non puoi effetturare ordini!' });
    });
  }

  check(req, res) {
    if ( !req.session._id ) return res.redirect('/login');

    conn.query("UPDATE orders SET status = 1 WHERE id = ? AND token = ?", [req.params.id, req.session.token], function(error, result) {
      if (error) throw error;
      if (result) {
        return res.json({ ok: true });
      }
      return res.json({ ok: false });
    });
  }

  delete(req, res) {
    if ( !req.session._id ) return res.redirect('/login');

    conn.query("DELETE FROM orders WHERE id = ? AND token = ?", [req.params.id, req.session.token], function(error, result) {
      if (error) throw error;
      if (result) {
        return res.json({ ok: true });
      }
      return res.json({ ok: false });
    });
  }
}

module.exports.OrdersController = OrdersController;