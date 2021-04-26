const CategoryColl = require('../models/category');

class CategoriesController {
  constructor () {
    this.get = this.get.bind(this);
    this.remove = this.remove.bind(this);
    this.add = this.add.bind(this);
  }

  async get(req, res, next) {
    let token = req.headers.apitoken;
    if( req.session._id ) token = req.session.token;

    // queries
    const result = await CategoryColl.find({ token });
    res.status(200).send(result);
  }

  async remove(req, res, next) {
    const item = await CategoryColl.findOne({ token: req.session.token, _id: req.params.id });

    try {
      item.delete();
    } catch (err) {
      console.log(err);
    }

    res.redirect('/categories');
  }

  async add(req, res) {
    const category = new CategoryColl({
      token: req.session.token,
      name: req.body.category
    });

    try {
      await category.save();
    } catch (err) {
      res.status(400).send({ ok: false });
    }

    res.status(201).send({ ok: true });
  }
}

module.exports.CategoriesController = CategoriesController;