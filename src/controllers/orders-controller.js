const OrderColl = require('../models/order');
const StatusColl = require('../models/status');
const TableColl = require('../models/table');
const validation = require('../utils/validation');
const schemes = require('../utils/schemes');
const mongoose = require('mongoose');
const moment = require('moment');

class OrdersController {
	constructor() {
		this.get = this.get.bind(this);
		this.getId = this.getId.bind(this);
		this.checked = this.checked.bind(this);
		this.add = this.add.bind(this);
		this.check = this.check.bind(this);
		this.delete = this.delete.bind(this);
	}

	async get(req, res, next) {
		let params = { token: req.session.token, status: 0 };

		params['createdAt'] = {
			$gte: moment(req.query.date).set('hour', 0).set('minutes', 0).set('seconds', 1).toDate(),
			$lt: moment(req.query.date).set('hour', 23).set('minutes', 59).set('seconds', 59).toDate(),
		};

		const result = await OrderColl.find(params);
		res.status(200).send(result);
	}

	async doing(req, res, next) {
		let params = { token: req.session.token, status: 1 };

		params['createdAt'] = {
			$gte: moment(req.query.date).set('hour', 0).set('minutes', 0).set('seconds', 1).toDate(),
			$lt: moment(req.query.date).set('hour', 23).set('minutes', 59).set('seconds', 59).toDate(),
		};

		const result = await OrderColl.find(params);
		res.status(200).send(result);
	}

	async checked(req, res, next) {
		let params = { token: req.session.token, status: 2 };

		params['createdAt'] = {
			$gte: moment(req.query.date).set('hour', 0).set('minutes', 0).set('seconds', 1).toDate(),
			$lt: moment(req.query.date).set('hour', 23).set('minutes', 59).set('seconds', 59).toDate(),
		};

		const result = await OrderColl.find(params);
		res.status(200).send(result);
	}

	async getId(req, res, next) {
		const result = await OrderColl.findOne({ token: req.session.token, _id: req.params.id });
		res.status(200).send(result);
	}

	async canAddOrders(token) {
		const status = await StatusColl.findOne({ token });
		return status.statusOrder;
	}

	async add(req, res, next) {
		const token = req.headers.apitoken;
		const canAdd = this.canAddOrders(token);

		if (!canAdd) {
			return res.status(200).send({ ok: false, msg: 'Non puoi effetturare ordini!' });
		}

		const table = req.body.nDesk;
		const passcode = req.body.access_code;
		// check pass code
		const tableFromDB = await TableColl.findOne({ token: token, _id: table, status: 1 });

		console.log(tableFromDB);
		if (!tableFromDB) {
			return res.status(200).send({ ok: false, msg: 'Il tavolo che hai selezionato non esiste, se si tratta di un errore contattata un cameriere.' });
		}

		if (tableFromDB.access_code != passcode) {
			return res.status(200).send({ ok: false, msg: 'Codice Sicurezza del tavolo non valido, se si tratta di un errore contattata un cameriere.' });
		}

		await validation.validateParams(schemes.order, { ...req.body });

		const order = new OrderColl({
			token,
			status: 0,
			...req.body
		});

		try {
			await order.save();
		} catch (err) {
			res.status(200).send({ ok: false, msg: 'Errore sconosciuto, riprovare dopo.' });
		}

		res.status(201).send({ ok: true, msg: 'Ordine eseguito!' });
	}

	async check(req, res) {
		const order = await OrderColl.findOne({ _id: req.params.id, token: req.session.token });
		order.status = 2;

		try {
			await order.save();
		} catch (err) {
			res.status(400).send({ ok: false });
		}

		res.status(200).send({ ok: true });
	}

	async checkTodo(req, res) {
		const order = await OrderColl.findOne({ _id: req.params.id, token: req.session.token });
		order.status = 0;

		try {
			await order.save();
		} catch (err) {
			res.status(400).send({ ok: false });
		}

		res.status(200).send({ ok: true });
	}

	async checkDoing(req, res) {
		const order = await OrderColl.findOne({ _id: req.params.id, token: req.session.token });
		order.status = 1;

		try {
			await order.save();
		} catch (err) {
			res.status(400).send({ ok: false });
		}

		res.status(200).send({ ok: true });
	}

	async delete(req, res) {
		const order = await OrderColl.findOne({ _id: req.params.id, token: req.session.token });

		try {
			await order.delete();
		} catch (err) {
			res.status(400).send({ ok: false });
		}

		res.status(200).send({ ok: true });
	}
}

module.exports.OrdersController = OrdersController;