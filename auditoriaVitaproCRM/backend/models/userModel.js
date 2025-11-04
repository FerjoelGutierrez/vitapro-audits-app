const { query } = require('../database');

async function getUserByEmail(correo) {
  const { rows } = await query('SELECT * FROM usuarios WHERE correo = $1', [correo]);
  return rows[0];
}

async function getUserById(id) {
  const { rows } = await query('SELECT id, nombre_completo, rol, correo, pais FROM usuarios WHERE id = $1', [id]);
  return rows[0];
}

async function createUser({ nombreCompleto, rol, correo, contrasenaHash, pais }) {
  const { rows } = await query(
    `INSERT INTO usuarios (nombre_completo, rol, correo, contrasena, pais)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, nombre_completo, rol, correo, pais`,
    [nombreCompleto, rol, correo, contrasenaHash, pais]
  );
  return rows[0];
}

async function updateUser(id, { nombreCompleto, rol, pais }) {
  const { rows } = await query(
    `UPDATE usuarios
     SET nombre_completo = COALESCE($1, nombre_completo),
         rol = COALESCE($2, rol),
         pais = COALESCE($3, pais)
     WHERE id = $4
     RETURNING id, nombre_completo, rol, correo, pais`,
    [nombreCompleto, rol, pais, id]
  );
  return rows[0];
}

async function updateUserPassword(id, contrasenaHash) {
  await query('UPDATE usuarios SET contrasena = $1 WHERE id = $2', [contrasenaHash, id]);
}

async function deleteUser(id) {
  await query('DELETE FROM usuarios WHERE id = $1', [id]);
}

async function listUsers({ rol, pais } = {}) {
  const filters = [];
  const values = [];

  if (rol) {
    values.push(rol);
    filters.push(`rol = $${values.length}`);
  }

  if (pais) {
    values.push(pais);
    filters.push(`pais = $${values.length}`);
  }

  const whereClause = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
  const { rows } = await query(`SELECT id, nombre_completo, rol, correo, pais FROM usuarios ${whereClause} ORDER BY nombre_completo`, values);
  return rows;
}

module.exports = {
  getUserByEmail,
  getUserById,
  createUser,
  updateUser,
  updateUserPassword,
  deleteUser,
  listUsers
};
