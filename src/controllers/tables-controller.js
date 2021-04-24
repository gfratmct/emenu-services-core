const TableColl = require('../models/table');
const validation = require('../utils/validation');
const schemes = require('../utils/schemes');
const OrderColl = require('../models/order');

// status = 0 -> not available
// status = 1 -> available

class TablesController {
	constructor() {
		this.getTables = this.getTables.bind(this);
		this.getTablesApis = this.getTablesApis.bind(this);
		this.getTableNotAvailable = this.getTableNotAvailable.bind(this);
		this.getSingleTable = this.getSingleTable.bind(this);
		this.addTable = this.addTable.bind(this);
		this.editTable = this.editTable.bind(this);
		this.deleteTable = this.deleteTable.bind(this);
	}

	async getTables(req, res, next) {
		const result = await TableColl.find({ token: req.session.token, status: 1 });
		res.status(200).send(result);
	}

	async getTablesApis(req, res, next) {
		const token = req.headers.apitoken;

		const result = await TableColl.find({ token: token, status: 1 });
		res.status(200).send(result);
	}

	async getTableNotAvailable(req, res, next) {
		const result = await TableColl.find({ token: req.session.token, status: 0 });
		res.status(200).send(result);
	}

	async getSingleTable(req, res, next) {
		const token = req.session.token;
		const id = req.params.id;

		const result = await TableColl.findOne({ _id: id, token: token });

		if (result.length < 1) {
			res.status(400).send({ ok: false, msg: 'Table not found' });
		}

		res.status(200).send(result);
	}

	async deleteTable(req, res, next) {
		const token = req.session.token;
		const id = req.params.id;

		const table = await TableColl.findOne({ _id: id, token: token });
		const result = await table.delete();

		res.redirect('/tables');
	}

	async addTable(req, res, next) {
		const token = req.session.token;
		const data = req.body;

		// validate data
		await validation.validateParams(schemes.table, data);

		const table = new TableColl({
			...data,
			token,
			status: 1
		});

		try {
			await table.save();
		} catch (err) {
			res.status(400).send({ ok: false, msg: 'Errore sconosciuto, riprova dopo.' });
		}

		res.status(201).send({ ok: true, msg: 'Tavolo aggiunto!' });
	}

	async editTable(req, res, next) {
		const token = req.session.token;
		const id = req.params.id;
		const data = req.body;

		// validate data
		await validation.validateParams(schemes.table, data);

		const table = await TableColl.findOne({ token: token, _id: id });
		table.name = data.name;
		table.access_code = data.access_code;

		try {
			await table.save();
		} catch (err) {
			res.status(400).send({ ok: false, msg: 'Errore sconosciuto, riprova dopo.' });
		}

		res.status(201).send({ ok: true, msg: 'Tavolo aggiornato!' });
	}
}

module.exports.TablesController = TablesController;