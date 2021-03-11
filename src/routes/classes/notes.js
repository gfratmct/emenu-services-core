const express = require('express');
const router = express.Router();
const cors = require('cors');
const errorMiddleware = require('../../middleware/errors');
const { authMiddleware } = require('../../middleware/auth');

const authed = authMiddleware.authAssert({ checkIdAssigned: true });

const { NotesController } = require('../../controllers/notes-controller');
const notes = new NotesController();
router.get('/notes', cors(), errorMiddleware(authed), errorMiddleware(notes.get));
router.post('/notes/add', cors(), errorMiddleware(authed), errorMiddleware(notes.add));
router.get('/notes/remove/:id', cors(), errorMiddleware(authed), errorMiddleware(notes.remove));

module.exports = router;