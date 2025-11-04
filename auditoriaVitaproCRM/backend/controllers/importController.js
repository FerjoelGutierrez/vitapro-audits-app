const { parseExcel, cleanupFile } = require('../services/importService');
const { createAuditor } = require('../models/auditorModel');
const { createProgrammer } = require('../models/programmerModel');
const { createHallazgo } = require('../models/igpModel');
const { createReporte } = require('../models/substandardModel');

async function importAuditores(req, res, next) {
  if (!req.file) {
    return res.status(400).json({ message: 'Archivo requerido' });
  }

  try {
    const rows = parseExcel(req.file.path);
    const results = [];
    for (const row of rows) {
      const auditor = await createAuditor({
        anio: row.Año || row.anio,
        nombre: row.Nombre || row.nombre,
        areaBase: row.AreaBase || row.area_base,
        programadorId: row.ProgramadorId || row.programador_id,
        pais: row.Pais || row.pais
      });
      results.push(auditor);
    }
    res.json({ total: results.length, data: results });
  } catch (error) {
    next(error);
  } finally {
    cleanupFile(req.file.path);
  }
}

async function importProgramadores(req, res, next) {
  if (!req.file) {
    return res.status(400).json({ message: 'Archivo requerido' });
  }

  try {
    const rows = parseExcel(req.file.path);
    const results = [];
    for (const row of rows) {
      const programmer = await createProgrammer({
        nombre: row.Nombre || row.nombre,
        paisBase: row.PaisBase || row.pais_base,
        activo: row.Activo !== undefined ? row.Activo : true
      });
      results.push(programmer);
    }
    res.json({ total: results.length, data: results });
  } catch (error) {
    next(error);
  } finally {
    cleanupFile(req.file.path);
  }
}

async function importIgp(req, res, next) {
  if (!req.file) {
    return res.status(400).json({ message: 'Archivo requerido' });
  }

  try {
    const rows = parseExcel(req.file.path);
    const results = [];
    for (const row of rows) {
      const hallazgo = await createHallazgo({
        prioridad: row.Prioridad,
        fechaHallazgo: row.Fecha || row.FechaHallazgo,
        estado: row.Estado,
        rutinaLean: row.RutinaLean,
        areaUsuario: row.AreaUsuario,
        responsable: row.Responsable,
        descripcionAccion: row.DescripcionAccion,
        areaProblema: row.AreaProblema,
        reportadoPor: row.ReportadoPor,
        descripcionProblema: row.DescripcionProblema,
        imagenEvidencia: row.ImagenEvidencia,
        planAccion: row.PlanAccion,
        comentarios: row.Comentarios,
        auditorId: row.AuditorId,
        programadorId: row.ProgramadorId
      });
      results.push(hallazgo);
    }
    res.json({ total: results.length, data: results });
  } catch (error) {
    next(error);
  } finally {
    cleanupFile(req.file.path);
  }
}

async function importSubestandar(req, res, next) {
  if (!req.file) {
    return res.status(400).json({ message: 'Archivo requerido' });
  }

  try {
    const rows = parseExcel(req.file.path);
    const results = [];
    for (const row of rows) {
      const reporte = await createReporte({
        tipo: row.Tipo,
        puntajeAuditoria: row.PuntajeAuditoria,
        departamento: row.Departamento,
        factor: row.Factor,
        puntajeFactor: row.PuntajeFactor,
        subfactor: row.Subfactor,
        puntajeSubfactor: row.PuntajeSubfactor,
        observaciones: row.Observaciones,
        usuario: row.Usuario,
        fecha: row.Fecha,
        imagenEvidencia: row.ImagenEvidencia,
        auditorId: row.AuditorId,
        cumplimiento: row.Cumplimiento,
        nivelRiesgo: row.NivelRiesgo
      });
      results.push(reporte);
    }
    res.json({ total: results.length, data: results });
  } catch (error) {
    next(error);
  } finally {
    cleanupFile(req.file.path);
  }
}

module.exports = {
  importAuditores,
  importProgramadores,
  importIgp,
  importSubestandar
};
