const { query } = require('../database');

async function createAuditor({ anio, nombre, areaBase, programadorId, pais }) {
  const { rows } = await query(
    `INSERT INTO auditores (anio, nombre, area_base, programador_id, pais)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [anio, nombre, areaBase, programadorId, pais]
  );
  return rows[0];
}

async function updateAuditor(id, { anio, nombre, areaBase, programadorId, pais }) {
  const { rows } = await query(
    `UPDATE auditores
     SET anio = COALESCE($1, anio),
         nombre = COALESCE($2, nombre),
         area_base = COALESCE($3, area_base),
         programador_id = COALESCE($4, programador_id),
         pais = COALESCE($5, pais)
     WHERE id = $6
     RETURNING *`,
    [anio, nombre, areaBase, programadorId, pais, id]
  );
  return rows[0];
}

async function deleteAuditor(id) {
  await query('DELETE FROM auditores WHERE id = $1', [id]);
}

async function getAuditorById(id) {
  const { rows } = await query('SELECT * FROM auditores WHERE id = $1', [id]);
  return rows[0];
}

async function listAuditors({ programadorId, pais } = {}) {
  const filters = [];
  const values = [];

  if (programadorId) {
    values.push(programadorId);
    filters.push(`programador_id = $${values.length}`);
  }

  if (pais) {
    values.push(pais);
    filters.push(`pais = $${values.length}`);
  }

  const where = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
  const { rows } = await query(
    `SELECT a.*, p.nombre AS programador_nombre
     FROM auditores a
     LEFT JOIN programadores p ON p.id = a.programador_id
     ${where}
     ORDER BY a.nombre`,
    values
  );
  return rows;
}

module.exports = {
  createAuditor,
  updateAuditor,
  deleteAuditor,
  getAuditorById,
  listAuditors
};
