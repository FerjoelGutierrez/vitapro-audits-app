const { validationResult } = require('express-validator');
const {
  createProgrammer,
  updateProgrammer,
  deleteProgrammer,
  getProgrammerById,
  listProgrammers
} = require('../models/programmerModel');

async function create(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const programmer = await createProgrammer(req.body);
    res.status(201).json(programmer);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const programmer = await updateProgrammer(req.params.id, req.body);
    res.json(programmer);
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await deleteProgrammer(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

async function list(req, res, next) {
  try {
    const programmers = await listProgrammers(req.query);
    res.json(programmers);
  } catch (error) {
    next(error);
  }
}

async function detail(req, res, next) {
  try {
    const programmer = await getProgrammerById(req.params.id);
    if (!programmer) {
      return res.status(404).json({ message: 'Programador no encontrado' });
    }
    res.json(programmer);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  create,
  update,
  remove,
  list,
  detail
};
