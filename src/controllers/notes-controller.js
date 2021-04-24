const NoteColl = require('../models/note');

class NotesController {
  constructor () {
    this.get = this.get.bind(this);
    this.remove = this.remove.bind(this);
    this.add = this.add.bind(this);
  }

  async get(req, res, next) {
    const result = await NoteColl.find({ token: req.session.token });
    res.status(200).send(result);
  }

  async remove(req, res, next) {
    const note = await NoteColl.findOne({ token: req.session.token, _id: req.params.id });

    try {
      await note.delete();
    } catch (err) {
      res.status(400).send({ ok: false });
    }

    res.redirect('/');
  }

  async add(req, res) {
    const note = new NoteColl({
      token: req.session.token,
      name: req.body.notetext
    });

    try {
      await note.save();
    } catch (err) {
      res.status(400).send({ ok: false });
    }

    res.status(201).send({ ok: true });
  }
}

module.exports.NotesController = NotesController;