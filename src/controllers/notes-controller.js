const mysql = require('mysql');
const { database } = require('../config/config');

const conn = mysql.createConnection({
  host: database.host,
  user: database.user,
  password: database.password,
  database: database.db,
  socketPath: database.socket
});

class NotesController {
  constructor () {
    this.get = this.get.bind(this);
    this.remove = this.remove.bind(this);
    this.add = this.add.bind(this);
  }

  get(req, res, next) {
    if ( !req.session._id ) return res.redirect('/login');

    conn.query('SELECT * FROM notes WHERE token = ?', [req.session.token], function(error, result) {
      if (error) throw error;
      return res.json(result);
    });
  }

  remove(req, res, next) {
    if ( !req.session._id ) return res.redirect('/login');

    conn.query("DELETE FROM notes WHERE id = ? AND token = ", [ req.params.id, req.session.token], function(error, result) {
      if (error) throw error;
      return res.redirect('/');
    });
  }

  add(req, res) {
    if ( !req.session._id ) return res.redirect('/login');

    conn.query("INSERT INTO notes VALUES (NULL, ?, ?, ?)", [ 
      req.session.token,
      req.body.notetext,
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

module.exports.NotesController = NotesController;