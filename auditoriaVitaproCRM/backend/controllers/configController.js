const { validationResult } = require('express-validator');
const {
  createConfigItem,
  updateConfigItem,
  deleteConfigItem,
  listConfigByType,
  listAllConfig
} = require('../models/configModel');

async function create(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const item = await createConfigItem(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const item = await updateConfigItem(req.params.id, req.body);
    res.json(item);
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await deleteConfigItem(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

async function list(req, res, next) {
  try {
    if (req.query.tipo) {
      const items = await listConfigByType(req.query.tipo);
      return res.json(items);
    }

    const items = await listAllConfig();
    res.json(items);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  create,
  update,
  remove,
  list
};
