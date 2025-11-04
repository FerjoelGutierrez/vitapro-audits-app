const { query } = require('../database');

async function createReporte(data) {
  const {
    tipo,
    puntajeAuditoria,
    departamento,
    factor,
    puntajeFactor,
    subfactor,
    puntajeSubfactor,
    observaciones,
    usuario,
    fecha,
    imagenEvidencia,
    auditorId,
    cumplimiento,
    nivelRiesgo
  } = data;

  const { rows } = await query(
    `INSERT INTO reportes_subestandar (
      tipo, puntaje_auditoria, departamento, factor, puntaje_factor,
      subfactor, puntaje_subfactor, observaciones, usuario_reporte,
      fecha_reporte, imagen_evidencia, auditor_id, cumplimiento, nivel_riesgo
    ) VALUES (
      $1, $2, $3, $4, $5,
      $6, $7, $8, $9,
      $10, $11, $12, $13, $14
    ) RETURNING *`,
    [
      tipo,
      puntajeAuditoria,
      departamento,
      factor,
      puntajeFactor,
      subfactor,
      puntajeSubfactor,
      observaciones,
      usuario,
      fecha,
      imagenEvidencia,
      auditorId,
      cumplimiento,
      nivelRiesgo
    ]
  );

  return rows[0];
}

async function updateReporte(id, data) {
  const fields = [];
  const values = [];
  let index = 1;

  Object.entries({
    tipo: data.tipo,
    puntaje_auditoria: data.puntajeAuditoria,
    departamento: data.departamento,
    factor: data.factor,
    puntaje_factor: data.puntajeFactor,
    subfactor: data.subfactor,
    puntaje_subfactor: data.puntajeSubfactor,
    observaciones: data.observaciones,
    usuario_reporte: data.usuario,
    fecha_reporte: data.fecha,
    imagen_evidencia: data.imagenEvidencia,
    auditor_id: data.auditorId,
    cumplimiento: data.cumplimiento,
    nivel_riesgo: data.nivelRiesgo
  }).forEach(([column, value]) => {
    if (value !== undefined) {
      fields.push(`${column} = $${index}`);
      values.push(value);
      index += 1;
    }
  });

  if (!fields.length) {
    const { rows } = await query('SELECT * FROM reportes_subestandar WHERE id = $1', [id]);
    return rows[0];
  }

  values.push(id);

  const { rows } = await query(
    `UPDATE reportes_subestandar SET ${fields.join(', ')} WHERE id = $${values.length} RETURNING *`,
    values
  );

  return rows[0];
}

async function deleteReporte(id) {
  await query('DELETE FROM reportes_subestandar WHERE id = $1', [id]);
}

async function getReporteById(id) {
  const { rows } = await query(
    `SELECT r.*, a.nombre AS auditor_nombre
     FROM reportes_subestandar r
     LEFT JOIN auditores a ON a.id = r.auditor_id
     WHERE r.id = $1`,
    [id]
  );
  return rows[0];
}

async function listReportes(filters = {}) {
  const conditions = [];
  const values = [];

  const map = {
    auditorId: 'r.auditor_id',
    departamento: 'r.departamento',
    tipo: 'r.tipo',
    anio: "EXTRACT(YEAR FROM r.fecha_reporte)",
    mes: "EXTRACT(MONTH FROM r.fecha_reporte)",
    dia: "EXTRACT(DAY FROM r.fecha_reporte)"
  };

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && map[key]) {
      values.push(value);
      conditions.push(`${map[key]} = $${values.length}`);
    }
  });

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const { rows } = await query(
    `SELECT r.*, a.nombre AS auditor_nombre
     FROM reportes_subestandar r
     LEFT JOIN auditores a ON a.id = r.auditor_id
     ${whereClause}
     ORDER BY r.fecha_reporte DESC`,
    values
  );
  return rows;
}

module.exports = {
  createReporte,
  updateReporte,
  deleteReporte,
  getReporteById,
  listReportes
};
