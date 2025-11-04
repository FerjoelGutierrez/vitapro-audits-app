const { validationResult } = require('express-validator');
const {
  createHallazgo,
  updateHallazgo,
  deleteHallazgo,
  getHallazgoById,
  listHallazgos
} = require('../models/igpModel');

function buildPayload(body, file) {
  const base = { ...body };
  if (file) {
    base.imagenEvidencia = `/uploads/${file.filename}`;
  }
  return {
    prioridad: base.prioridad,
    fechaHallazgo: base.fechaHallazgo,
    estado: base.estado,
    rutinaLean: base.rutinaLean,
    areaUsuario: base.areaUsuario,
    responsable: base.responsable,
    descripcionAccion: base.descripcionAccion,
    areaProblema: base.areaProblema,
    reportadoPor: base.reportadoPor,
    descripcionProblema: base.descripcionProblema,
    imagenEvidencia: base.imagenEvidencia,
    planAccion: base.planAccion,
    comentarios: base.comentarios,
    auditorId: base.auditorId,
    programadorId: base.programadorId
  };
}

async function create(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const hallazgo = await createHallazgo(buildPayload(req.body, req.file));
    res.status(201).json(hallazgo);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const hallazgo = await updateHallazgo(req.params.id, buildPayload(req.body, req.file));
    res.json(hallazgo);
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await deleteHallazgo(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

async function list(req, res, next) {
  try {
    const hallazgos = await listHallazgos(req.query);
    res.json(hallazgos);
  } catch (error) {
    next(error);
  }
}

async function detail(req, res, next) {
  try {
    const hallazgo = await getHallazgoById(req.params.id);
    if (!hallazgo) {
      return res.status(404).json({ message: 'Hallazgo no encontrado' });
    }
    res.json(hallazgo);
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
