const OrderColl = require('../models/order');
const StatusColl = require('../models/status');
const validation = require('../utils/validation');
const schemes = require('../utils/schemes');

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
    const result = await OrderColl.find({ token: req.session.token, status: 0 });
    res.status(200).send(result);
  }

  async checked(req, res, next) {
    const result = await OrderColl.find({ token: req.session.token, status: 1 });
    res.status(200).send(result);
  }

  async getId(req, res, next) {
    const result = await OrderColl.find({ token: req.session.token, id: req.params.id });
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
      return res.status(401).send({ ok: false, msg: 'Non puoi effetturare ordini!' });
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
      res.status(400).send({ ok: false, msg: 'Errore sconosciuto, riprovare dopo.' });
    }

    res.status(201).send({ ok: true, msg: 'Ordine eseguito!' });
  }

  async check(req, res) {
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