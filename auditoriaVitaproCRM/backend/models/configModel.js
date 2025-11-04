const { query } = require('../database');

async function createConfigItem({ tipo, nombre, descripcion, activo = true }) {
  const { rows } = await query(
    `INSERT INTO configuracion (tipo, nombre, descripcion, activo)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [tipo, nombre, descripcion, activo]
  );
  return rows[0];
}

async function updateConfigItem(id, { nombre, descripcion, activo }) {
  const fields = [];
  const values = [];
  let index = 1;

  Object.entries({ nombre, descripcion, activo }).forEach(([column, value]) => {
    if (value !== undefined) {
      fields.push(`${column} = $${index}`);
      values.push(value);
      index += 1;
    }
  });

  if (!fields.length) {
    const { rows } = await query('SELECT * FROM configuracion WHERE id = $1', [id]);
    return rows[0];
  }

  values.push(id);

  const { rows } = await query(
    `UPDATE configuracion SET ${fields.join(', ')} WHERE id = $${values.length} RETURNING *`,
    values
  );
  return rows[0];
}

async function deleteConfigItem(id) {
  await query('DELETE FROM configuracion WHERE id = $1', [id]);
}

async function listConfigByType(tipo) {
  const { rows } = await query(
    `SELECT * FROM configuracion WHERE tipo = $1 ORDER BY nombre`,
    [tipo]
  );
  return rows;
}

async function listAllConfig() {
  const { rows } = await query('SELECT * FROM configuracion ORDER BY tipo, nombre');
  return rows;
}

module.exports = {
  createConfigItem,
  updateConfigItem,
  deleteConfigItem,
  listConfigByType,
  listAllConfig
};
