const StatusColl = require('../models/status');

class InformationsController {
  constructor () {
    this.get = this.get.bind(this);
    this.edit = this.edit.bind(this);
  }

  async get(req, res, next) {
    let token = req.headers.apitoken;
    if( req.session._id ) token = req.session.token;

    const result = await StatusColl.findOne({ token });
    res.status(200).send(result);
  }

  async edit(req, res, next) {
    const item = await StatusColl.findOne({ token: req.session.token });

    console.log({ token: req.session.token })
    console.log(item);

    item.statusBar = req.body.bar == true;
    item.statusOrder = req.body.order == true;
    item.statusRestaurant = req.body.risto == true;

    const result = await item.save();
    res.status(200).send(result);
  }
}

module.exports.InformationsController = InformationsController;