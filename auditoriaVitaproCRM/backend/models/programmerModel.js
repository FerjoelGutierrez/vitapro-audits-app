const { query } = require('../database');

async function createProgrammer({ nombre, paisBase, activo }) {
  const { rows } = await query(
    `INSERT INTO programadores (nombre, pais_base, activo)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [nombre, paisBase, activo]
  );
  return rows[0];
}

async function updateProgrammer(id, { nombre, paisBase, activo }) {
  const { rows } = await query(
    `UPDATE programadores
     SET nombre = COALESCE($1, nombre),
         pais_base = COALESCE($2, pais_base),
         activo = COALESCE($3, activo)
     WHERE id = $4
     RETURNING *`,
    [nombre, paisBase, activo, id]
  );
  return rows[0];
}

async function deleteProgrammer(id) {
  await query('DELETE FROM programadores WHERE id = $1', [id]);
}

async function getProgrammerById(id) {
  const { rows } = await query('SELECT * FROM programadores WHERE id = $1', [id]);
  return rows[0];
}

async function listProgrammers({ activo, pais } = {}) {
  const values = [];
  const filters = [];

  if (typeof activo === 'boolean') {
    values.push(activo);
    filters.push(`activo = $${values.length}`);
  }

  if (pais) {
    values.push(pais);
    filters.push(`pais_base = $${values.length}`);
  }

  const whereClause = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
  const { rows } = await query(`SELECT * FROM programadores ${whereClause} ORDER BY nombre`, values);
  return rows;
}

module.exports = {
  createProgrammer,
  updateProgrammer,
  deleteProgrammer,
  getProgrammerById,
  listProgrammers
};
