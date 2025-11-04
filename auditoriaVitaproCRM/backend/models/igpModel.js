const { query } = require('../database');

async function createHallazgo(data) {
  const {
    prioridad,
    fechaHallazgo,
    estado,
    rutinaLean,
    areaUsuario,
    responsable,
    descripcionAccion,
    areaProblema,
    reportadoPor,
    descripcionProblema,
    imagenEvidencia,
    planAccion,
    comentarios,
    auditorId,
    programadorId
  } = data;

  const { rows } = await query(
    `INSERT INTO igp_hallazgos (
      prioridad, fecha_hallazgo, estado, rutina_lean, area_usuario,
      responsable, descripcion_accion, area_problema, reportado_por,
      descripcion_problema, imagen_evidencia, plan_accion, comentarios,
      auditor_id, programador_id
    ) VALUES (
      $1, $2, $3, $4, $5,
      $6, $7, $8, $9,
      $10, $11, $12, $13,
      $14, $15
    ) RETURNING *`,
    [
      prioridad,
      fechaHallazgo,
      estado,
      rutinaLean,
      areaUsuario,
      responsable,
      descripcionAccion,
      areaProblema,
      reportadoPor,
      descripcionProblema,
      imagenEvidencia,
      planAccion,
      comentarios,
      auditorId,
      programadorId
    ]
  );

  return rows[0];
}

async function updateHallazgo(id, data) {
  const fields = [];
  const values = [];
  let index = 1;

  Object.entries({
    prioridad: data.prioridad,
    fecha_hallazgo: data.fechaHallazgo,
    estado: data.estado,
    rutina_lean: data.rutinaLean,
    area_usuario: data.areaUsuario,
    responsable: data.responsable,
    descripcion_accion: data.descripcionAccion,
    area_problema: data.areaProblema,
    reportado_por: data.reportadoPor,
    descripcion_problema: data.descripcionProblema,
    imagen_evidencia: data.imagenEvidencia,
    plan_accion: data.planAccion,
    comentarios: data.comentarios,
    auditor_id: data.auditorId,
    programador_id: data.programadorId
  }).forEach(([column, value]) => {
    if (value !== undefined) {
      fields.push(`${column} = $${index}`);
      values.push(value);
      index += 1;
    }
  });

  if (!fields.length) {
    const { rows } = await query('SELECT * FROM igp_hallazgos WHERE id = $1', [id]);
    return rows[0];
  }

  values.push(id);

  const { rows } = await query(
    `UPDATE igp_hallazgos SET ${fields.join(', ')} WHERE id = $${values.length} RETURNING *`,
    values
  );

  return rows[0];
}

async function deleteHallazgo(id) {
  await query('DELETE FROM igp_hallazgos WHERE id = $1', [id]);
}

async function getHallazgoById(id) {
  const { rows } = await query(
    `SELECT h.*, a.nombre AS auditor_nombre, p.nombre AS programador_nombre
     FROM igp_hallazgos h
     LEFT JOIN auditores a ON a.id = h.auditor_id
     LEFT JOIN programadores p ON p.id = h.programador_id
     WHERE h.id = $1`,
    [id]
  );
  return rows[0];
}

async function listHallazgos(filters = {}) {
  const conditions = [];
  const values = [];

  const map = {
    estado: 'h.estado',
    auditorId: 'h.auditor_id',
    programadorId: 'h.programador_id',
    pais: 'a.pais',
    anio: "EXTRACT(YEAR FROM h.fecha_hallazgo)",
    mes: "EXTRACT(MONTH FROM h.fecha_hallazgo)",
    dia: "EXTRACT(DAY FROM h.fecha_hallazgo)",
    areaProblema: 'h.area_problema'
  };

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && map[key]) {
      values.push(value);
      conditions.push(`${map[key]} = $${values.length}`);
    }
  });

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const { rows } = await query(
    `SELECT h.*, a.nombre AS auditor_nombre, p.nombre AS programador_nombre
     FROM igp_hallazgos h
     LEFT JOIN auditores a ON a.id = h.auditor_id
     LEFT JOIN programadores p ON p.id = h.programador_id
     ${whereClause}
     ORDER BY h.fecha_hallazgo DESC`,
    values
  );
  return rows;
}

module.exports = {
  createHallazgo,
  updateHallazgo,
  deleteHallazgo,
  getHallazgoById,
  listHallazgos
};
