const { validationResult } = require('express-validator');
const {
  createAuditor,
  updateAuditor,
  deleteAuditor,
  getAuditorById,
  listAuditors
} = require('../models/auditorModel');

function sanitizeAuditorForRole(auditor, role) {
  if (!auditor) return auditor;
  if (role === 'Auditor') {
    const { area_base, ...rest } = auditor;
    return rest;
  }
  return auditor;
}

async function create(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const auditor = await createAuditor(req.body);
    res.status(201).json(sanitizeAuditorForRole(auditor, req.user.rol));
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const auditor = await updateAuditor(req.params.id, req.body);
    res.json(sanitizeAuditorForRole(auditor, req.user.rol));
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await deleteAuditor(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

async function list(req, res, next) {
  try {
    const auditors = await listAuditors(req.query);
    res.json(auditors.map((auditor) => sanitizeAuditorForRole(auditor, req.user.rol)));
  } catch (error) {
    next(error);
  }
}

async function detail(req, res, next) {
  try {
    const auditor = await getAuditorById(req.params.id);
    if (!auditor) {
      return res.status(404).json({ message: 'Auditor no encontrado' });
    }
    res.json(sanitizeAuditorForRole(auditor, req.user.rol));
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
