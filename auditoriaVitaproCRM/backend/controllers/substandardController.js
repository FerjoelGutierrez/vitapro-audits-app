const { validationResult } = require('express-validator');
const {
  createReporte,
  updateReporte,
  deleteReporte,
  getReporteById,
  listReportes
} = require('../models/substandardModel');

function calculateCumplimiento({ puntajeFactor = 0, puntajeSubfactor = 0, puntajeAuditoria = 0 }) {
  const total = Number(puntajeFactor) + Number(puntajeSubfactor) + Number(puntajeAuditoria);
  if (!total) return 0;
  const max = 300; // escala genérica
  return Math.min(100, Math.round((total / max) * 100));
}

function determineNivelRiesgo(cumplimiento) {
  if (cumplimiento >= 85) return 'Verde';
  if (cumplimiento >= 60) return 'Amarillo';
  return 'Rojo';
}

function buildPayload(body, file) {
  const base = { ...body };
  if (file) {
    base.imagenEvidencia = `/uploads/${file.filename}`;
  }

  const cumplimiento = base.cumplimiento !== undefined
    ? Number(base.cumplimiento)
    : calculateCumplimiento(base);

  return {
    tipo: base.tipo,
    puntajeAuditoria: base.puntajeAuditoria,
    departamento: base.departamento,
    factor: base.factor,
    puntajeFactor: base.puntajeFactor,
    subfactor: base.subfactor,
    puntajeSubfactor: base.puntajeSubfactor,
    observaciones: base.observaciones,
    usuario: base.usuario,
    fecha: base.fecha,
    imagenEvidencia: base.imagenEvidencia,
    auditorId: base.auditorId,
    cumplimiento,
    nivelRiesgo: determineNivelRiesgo(cumplimiento)
  };
}

async function create(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const reporte = await createReporte(buildPayload(req.body, req.file));
    res.status(201).json(reporte);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const reporte = await updateReporte(req.params.id, buildPayload(req.body, req.file));
    res.json(reporte);
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await deleteReporte(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

async function list(req, res, next) {
  try {
    const reportes = await listReportes(req.query);
    res.json(reportes);
  } catch (error) {
    next(error);
  }
}

async function detail(req, res, next) {
  try {
    const reporte = await getReporteById(req.params.id);
    if (!reporte) {
      return res.status(404).json({ message: 'Reporte no encontrado' });
    }
    res.json(reporte);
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
