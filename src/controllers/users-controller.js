const md5 = require('md5');
const UserColl = require('../models/user');
const StatusColl = require('../models/status');
const { saltPassword } = require('../config/config')
const { randomValueHex } = require('../config/functions');
const validation = require('../utils/validation');
const schemes = require('../utils/schemes');
const moment = require('moment');

class UserController {
  constructor () {
    this.login = this.login.bind(this);
    this.logout = this.logout.bind(this);
		this.getUsers = this.getUsers.bind(this);
		this.singleUser = this.singleUser.bind(this);
		this.editUser = this.editUser.bind(this);
		this.deleteUser = this.deleteUser.bind(this);
  }

  async auth(email, password) {
    const result = await UserColl.findOne({ email, password });
    return result;
  }

	async getUsers(req, res, next) {
		const result = await UserColl.find();
    res.status(200).send(result);
	}

	async singleUser(req, res, next) {
		const result = await UserColl.findOne({ _id: req.params.id });
    res.status(200).send(result);
	}

  async createUser(req, res, next) {
    await validation.validateParams(schemes.user, { ...req.body });

    let token = randomValueHex(20);

    const user = new UserColl({
      ...req.body, token, lastPayment: moment()
    })

    const status = new StatusColl({ token, statusBar: false, statusOrder: false, statusRestaurant: false });

    try {
      await user.save();
      await status.save();
    } catch (err) {
       res.status(400).send({ ok: false, msg: 'Errore nella creazione informazioni ristorante.' });
    }

    res.status(201).send({ ok: true, msg: 'Utente creato con successo.' });
  }

	async editUser(req, res, next) {
    await validation.validateParams(schemes.user, { ...req.body });

    const user = await UserColl.findOne({ _id: req.params.id });
		user.name = req.body.name;
		user.surname = req.body.surname;
		user.email = req.body.email;

    try {
      await user.save();
    } catch (err) {
       res.status(400).send({ ok: false, msg: 'Errore.' });
    }

    res.status(201).send({ ok: true, msg: 'Utente aggiornato con successo.' });
  }

	async deleteUser(req, res, next) {
    const user = await UserColl.findOne({ _id: req.params.id });

    try {
      await user.delete();
			// todo remove all products, orders, status, notes, categories, ecc.
    } catch (err) {
       res.status(400).send({ ok: false, msg: 'Errore.' });
    }

    res.status(201).send({ ok: true, msg: 'Utente eliminato con successo.' });
  }

  async login(req, res, next) {
    let sess = req.session;

    let email = req.body.email;
    let password = md5(`${saltPassword+req.body.password}`);

    const result = await this.auth(email, password);

    // setting session vars
    sess._id = result._id;
    sess.userLogged = true;
    sess.email = result.email;
    sess.token = result.token;
    sess.isAdmin = result.isAdmin;
    sess.isStaff = result.isStaff;

    return res.json({ ok: true, data: result });
  }

  async logout(req, res) {
    let sess = req.session;
    if (!sess.userLogged) return res.redirect('/');

    req.session.destroy((err) => {
      if (err) throw err;
      res.redirect('/');
    });
  }
}

module.exports.UserController = UserController;