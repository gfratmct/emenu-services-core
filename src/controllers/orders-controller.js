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

		const result = await OrderColl.aggregate([
			{
				$match: params,
			},
			{
				$lookup: {
					from: 'tables',
					localField: 'nDesk',
					foreignField: '_id',
					as: 'tableinfo'
				}
			}
		]);
		res.status(200).send(result);
	}

	async doing(req, res, next) {
		let params = { token: req.session.token, status: 1 };

		params['createdAt'] = {
			$gte: moment(req.query.date).set('hour', 0).set('minutes', 0).set('seconds', 1).toDate(),
			$lt: moment(req.query.date).set('hour', 23).set('minutes', 59).set('seconds', 59).toDate(),
		};

		const result = await OrderColl.aggregate([
			{
				$match: params,
			},
			{
				$lookup: {
					from: 'tables',
					localField: 'nDesk',
					foreignField: '_id',
					as: 'tableinfo'
				}
			}
		]);
		res.status(200).send(result);
	}

	async checked(req, res, next) {
		let params = { token: req.session.token, status: 2 };

		params['createdAt'] = {
			$gte: moment(req.query.date).set('hour', 0).set('minutes', 0).set('seconds', 1).toDate(),
			$lt: moment(req.query.date).set('hour', 23).set('minutes', 59).set('seconds', 59).toDate(),
		};

		const result = await OrderColl.aggregate([
			{
				$match: params,
			},
			{
				$lookup: {
					from: 'tables',
					localField: 'nDesk',
					foreignField: '_id',
					as: 'tableinfo'
				}
			}
		]);
		res.status(200).send(result);
	}

	async getId(req, res, next) {
		const result = await OrderColl.aggregate([
			{
				$match: { token: req.session.token, _id: mongoose.Types.ObjectId(req.params.id) },
			},
			{
				$lookup: {
					from: 'tables',
					localField: 'nDesk',
					foreignField: '_id',
					as: 'tableinfo'
				}
			}
		]);
		res.status(200).send(result[0]);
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

			// set status not available table
			tableFromDB.status = 0;
			await tableFromDB.save();
		} catch (err) {
			res.status(200).send({ ok: false, msg: 'Errore sconosciuto, riprovare dopo.' });
		}

		res.status(201).send({ ok: true, msg: 'Ordine eseguito!' });
	}

	async check(req, res) {
		const order = await OrderColl.findOne({ _id: req.params.id, token: req.session.token });
		const table = await TableColl.findOne({ token: req.session.token, _id: order.nDesk });

		order.status = 2;
		table.status = 1;

		try {
			await order.save();
			await table.save();
		} catch (err) {
			res.status(400).send({ ok: false });
		}

		res.status(200).send({ ok: true });
	}

	async checkTodo(req, res) {
		const order = await OrderColl.findOne({ _id: req.params.id, token: req.session.token });
		const table = await TableColl.findOne({ token: req.session.token, _id: order.nDesk });

		order.status = 0;
		table.status = 0;

		try {
			await order.save();
			await table.save();
		} catch (err) {
			res.status(400).send({ ok: false });
		}

		res.status(200).send({ ok: true });
	}

	async checkDoing(req, res) {
		const order = await OrderColl.findOne({ _id: req.params.id, token: req.session.token });
		const table = await TableColl.findOne({ token: req.session.token, _id: order.nDesk });

		order.status = 1;
		table.status = 0;

		try {
			await order.save();
			await table.save();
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