const express = require("express")
const ProductColl = require('../models/product');
const validation = require('../utils/validation');
const schemes = require('../utils/schemes');

class ProductsController {
  constructor () {
    this.get = this.get.bind(this);
    this.getByCat = this.getByCat.bind(this);
    this.getById = this.getById.bind(this);
    this.remove = this.remove.bind(this);
    this.add = this.add.bind(this);
    this.edit = this.edit.bind(this);
  }

  /**
   * Get all products by restaurant token
   * @param {express.Request} req 
   * @param {express.Response} res 
   * @param {express.NextFunction} next 
   */
  async get(req, res, next) {
    let token = req.headers.apitoken;
    if( req.session._id ) token = req.session.token;

    let result = await ProductColl.find({ token: token });
    if ( req.query.cons != null && req.query.cons != '' ) {
      result = await ProductColl.find({ cons: true, token: token });
    }

    res.status(200).send(result);
  }

  async getByCat(req, res, next) {
    let token = req.headers.apitoken;
    if( req.session._id ) token = req.session.token;

    const result = await ProductColl.find({ categoryId: req.query.cat, token: token });
    res.status(200).send(result);
  }

  async getById(req, res, next) {
    const result = await ProductColl.find({ _id: req.params.id, token: req.session.token });
    res.status(200).send(result);
  }

  async remove(req, res, next) {
    const result = await ProductColl.findOne({ _id: req.params.id, token: req.session.token });

    await result.delete();
    res.redirect('/products');
  }

  async add(req, res) {
    await validation.validateParams(schemes.product, { ...req.body });

    const product = new ProductColl({
      token: req.session.token,
      ...req.body
    });

    try {
      await product.save();
    } catch (err) {
      res.status(400).send({ ok: false });
    }
    
    res.status(201).send({ ok: true });
  }

  async edit(req, res, next) {
    await validation.validateParams(schemes.product, { ...req.body });

    try {
      const result = await ProductColl.update({ _id: id, token: req.session.token }, { $set: { ...req.body } }, { runValidators: true });
      assertExposable(!(result.n < 1 || result.n > 2), 'customer_not_found');
    } catch (err) {
      res.status(400).send({ ok: false });
    }
    
    res.status(200).send({ ok: true });
  }
}

module.exports.ProductsController = ProductsController;