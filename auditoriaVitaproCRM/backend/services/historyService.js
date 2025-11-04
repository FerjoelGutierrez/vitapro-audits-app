const { query } = require('../database');

async function getHistoryRecords(filters = {}) {
  const conditions = [];
  const values = [];
  let index = 1;

  function pushCondition(condition, value) {
    if (value !== undefined && value !== null && value !== '') {
      conditions.push(condition.replace('$index', `$${index}`));
      values.push(value);
      index += 1;
    }
  }

  pushCondition('registro.anio = $index', filters.anio);
  pushCondition('registro.mes = $index', filters.mes);
  pushCondition('registro.dia = $index', filters.dia);
  pushCondition('registro.auditor_id = $index', filters.auditorId);
  pushCondition('registro.programador_id = $index', filters.programadorId);
  pushCondition('registro.pais = $index', filters.pais);
  pushCondition('registro.tipo = $index', filters.tipoHallazgo);

  if (filters.search) {
    conditions.push(`(registro.nombre ILIKE $${index} OR registro.descripcion ILIKE $${index})`);
    values.push(`%${filters.search}%`);
    index += 1;
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const { rows } = await query(
    `SELECT * FROM (
      SELECT
        'IGP' AS tipo,
        h.id,
        h.fecha_hallazgo AS fecha,
        EXTRACT(YEAR FROM h.fecha_hallazgo) AS anio,
        EXTRACT(MONTH FROM h.fecha_hallazgo) AS mes,
        EXTRACT(DAY FROM h.fecha_hallazgo) AS dia,
        h.descripcion_problema AS descripcion,
        h.area_problema AS categoria,
        h.estado,
        h.prioridad,
        a.nombre AS nombre,
        a.id AS auditor_id,
        p.id AS programador_id,
        a.pais,
        NULL::TEXT AS cumplimiento,
        h.descripcion_accion AS detalle
      FROM igp_hallazgos h
      LEFT JOIN auditores a ON a.id = h.auditor_id
      LEFT JOIN programadores p ON p.id = h.programador_id

      UNION ALL

      SELECT
        'SUBESTANDAR' AS tipo,
        r.id,
        r.fecha_reporte AS fecha,
        EXTRACT(YEAR FROM r.fecha_reporte) AS anio,
        EXTRACT(MONTH FROM r.fecha_reporte) AS mes,
        EXTRACT(DAY FROM r.fecha_reporte) AS dia,
        r.observaciones AS descripcion,
        r.factor AS categoria,
        NULL AS estado,
        NULL AS prioridad,
        a.nombre AS nombre,
        a.id AS auditor_id,
        NULL AS programador_id,
        a.pais,
        r.cumplimiento::TEXT AS cumplimiento,
        r.tipo AS detalle
      FROM reportes_subestandar r
      LEFT JOIN auditores a ON a.id = r.auditor_id
    ) AS registro
    ${whereClause}
    ORDER BY registro.fecha DESC
  `,
    values
  );

  return rows;
}

module.exports = {
  getHistoryRecords
};
