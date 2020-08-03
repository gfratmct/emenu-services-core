const mysql = require('mysql');
const { database, token } = require('../config/config');

const conn = mysql.createConnection({
  host: database.host,
  user: database.user,
  password: database.password,
  database: database.db,
  socketPath: database.socket
});


class InformationsController {
  constructor () {
    this.get = this.get.bind(this);
    this.edit = this.edit.bind(this);
  }

  get(req, res, next) {
    if ( req.headers.apitoken == undefined && !req.session._id ) return res.json({ error: 'Token not found', ok: false });

    let token = req.headers.apitoken;
    if( req.session._id ) token = req.session.token;
    
    // queries
    conn.query('SELECT * FROM informations WHERE token = ?', [token], function(error, result) {
      if (error) throw error;
      return res.json(result);
    });
  }

  edit(req, res, next) {
    // if is invalid key token block oreders
    if ( !req.session._id ) return res.redirect('/login');

    conn.query("UPDATE informations SET statusRistorante = ?, statusBar = ?, statusOrder = ? WHERE id = ? AND token = ?", [
      req.body.risto == true ? 1 : 0,
      req.body.bar == true ? 1 : 0,
      req.body.order == true ? 1 : 0,
      req.body.id,
      req.session.token
    ], function(error, result) {
      if (error) throw error;
      return res.json(result);
    });
  }
}

module.exports.InformationsController = InformationsController;