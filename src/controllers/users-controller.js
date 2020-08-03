const md5 = require('md5');
const mysql = require('mysql');
const { database, token, saltPassword } = require('../config/config');
const { randomValueHex } = require('../config/functions');

const conn = mysql.createConnection({
  host: database.host,
  user: database.user,
  password: database.password,
  database: database.db,
  socketPath: database.socket
});

class UserController {
  constructor () {
    this.login = this.login.bind(this);
    this.logout = this.logout.bind(this);
  }

  auth(email, password, callback) {
    conn.query("SELECT * FROM users WHERE email = ? AND password = ? LIMIT 1", [
      email,
      password
    ], function(error, result) {
      if (error) throw error;

      return callback(result);
    });
  }

  // createUser(req, res, next) {
  //   let sess = req.session;

  //   if ( !sess._id || !sess.isAdmin ) {
  //     return res.status(401).json({ ok: false, msg: 'Error 401: Unauthorized'});
  //   }

    // check if email exist
  //   conn.query('SELECT * FROM users WHERE email = ?', [req.body.email], (error, result) => {
  //     if ( error ) throw error;
  //     console.log(result.length)

  //     if ( result.length >= 1 ) return res.json({ ok: false, msg: 'Email già esistente.' });

  //     let token = randomValueHex(20);
  //     console.log(token);
  
  //     conn.query("INSERT INTO users VALUES (NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [
  //       req.body.name,
  //       req.body.surname,
  //       req.body.email,
  //       md5(saltPassword+req.body.password),
  //       token,
  //       req.body.last_payment,
  //       0,
  //       new Date().toISOString().slice(0,10) + ' ' + new Date().getHours().toString()+':'+new Date().getMinutes().toString()+':'+new Date().getSeconds().toString(),
  //       new Date().toISOString().slice(0,10) + ' ' + new Date().getHours().toString()+':'+new Date().getMinutes().toString()+':'+new Date().getSeconds().toString()
  //     ], function(error, result) {
  //       if (error) throw error;
  //       if ( !result ) return res.json({ ok: false, msg: 'Errore nella creazione dell\'utente.' });
  
  //       conn.query("INSERT INTO informations VALUES (NULL, ?, ?, ?, ?)", [
  //         token,
  //         0,
  //         0,
  //         0
  //       ], function(error, result) {
  //         if (error) throw error;
  //         if ( !result ) return res.json({ ok: false, msg: 'Errore nella creazione informazioni ristorante.' });

  //         return res.json({ ok: true, msg: 'Utente creato con successo.' });
  //       });
  //     });
  //   });
  // }

  login(req, res, next) {
    let sess = req.session;

    let email = req.body.email;
    let password = saltPassword+req.body.password;

    this.auth(email, md5(password), (result) => {
      if ( result.length == 0 || result.length > 1 ) return res.json({ ok: false, data: [] });

      // setting session vars
      sess._id = result[0].id;
      sess.userLogged = true;
      sess.email = result[0].email;
      sess.token = result[0].token;
      sess.isAdmin = result[0].is_admin == 1;

      return res.json({ ok: true, data: result });
    });
  }

  logout(req, res) {
    let sess = req.session;
    if (!sess.userLogged) return res.redirect('/');

    req.session.destroy((err) => {
      if (err) throw err;
      res.redirect('/');
    });
  }
}

module.exports.UserController = UserController;