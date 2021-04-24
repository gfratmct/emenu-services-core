const express = require("express")
const mongoose = require('mongoose');

const ProductColl = require('../models/product');
const validation = require('../utils/validation');
const schemes = require('../utils/schemes');

class ProductsController {
  constructor () {
    this.get = this.get.bind(this);
    this.getCons = this.getCons.bind(this);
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

    let result = await ProductColl.aggregate([
      { $match: { token: token } },
      {
        $lookup: {
          from: 'categories',
          localField: 'categoryId',
          foreignField: '_id',
          as: 'categoryinfo'
        }
      }
    ]);
    if ( req.query.cons != null && req.query.cons != '' ) {
      result = await ProductColl.aggregate([
        { $match: { token: token, cons: true } },
        {
          $lookup: {
            from: 'categories',
            localField: 'categoryId',
            foreignField: '_id',
            as: 'categoryinfo'
          }
        }
      ]);
    }

    res.status(200).send(result);
  }

	async getCons(req, res, next) {
    let token = req.headers.apitoken;
    if( req.session._id ) token = req.session.token;

    let result = await ProductColl.aggregate([
      { $match: { token: token, cons: true } },
      {
        $lookup: {
          from: 'categories',
          localField: 'categoryId',
          foreignField: '_id',
          as: 'categoryinfo'
        }
      }
    ]);
    if ( req.query.cons != null && req.query.cons != '' ) {
      result = await ProductColl.aggregate([
        { $match: { token: token, cons: true } },
        {
          $lookup: {
            from: 'categories',
            localField: 'categoryId',
            foreignField: '_id',
            as: 'categoryinfo'
          }
        }
      ]);
    }

    res.status(200).send(result);
  }

  async getByCat(req, res, next) {
    let token = req.headers.apitoken;
    if( req.session._id ) token = req.session.token;

    const result = await ProductColl.aggregate([
      { $match: { categoryId: mongoose.Types.ObjectId(req.query.cat), token: token } },
      {
        $lookup: {
          from: 'categories',
          localField: 'categoryId',
          foreignField: '_id',
          as: 'categoryinfo'
        }
      }
    ]);
    res.status(200).send(result);
  }

  async getById(req, res, next) {
    const result = await ProductColl.aggregate([
      { $match: { _id: mongoose.Types.ObjectId(req.params.id), token: req.session.token } },
      {
        $lookup: {
          from: 'categories',
          localField: 'categoryId',
          foreignField: '_id',
          as: 'categoryinfo'
        }
      }
    ]);
    res.status(200).send(result[0]);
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
      res.status(400).send({ ok: false, msg: 'Impossibile creare il prodotto.' });
    }
    
    res.status(201).send({ ok: true });
  }

  async edit(req, res, next) {
    await validation.validateParams(schemes.product, { ...req.body });

    const result = await ProductColl.findOne({ _id: req.params.id, token: req.session.token });

    result.name = req.body.name;
    result.description = req.body.description;
    result.others = req.body.others;
    result.price = req.body.price;
    result.cons = req.body.cons;

    try {
      await result.save();
    } catch (err) {
      res.status(400).send({ ok: false, err });
    }
    
    res.status(200).send({ ok: true });
  }
}

module.exports.ProductsController = ProductsController;