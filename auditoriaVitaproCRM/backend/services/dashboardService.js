const { query } = require('../database');

function buildDateFilters({ anio, mes, dia }, alias, column) {
  const clauses = [];
  const values = [];

  if (anio) {
    values.push(anio);
    clauses.push(`EXTRACT(YEAR FROM ${alias}.${column}) = $${values.length}`);
  }
  if (mes) {
    values.push(mes);
    clauses.push(`EXTRACT(MONTH FROM ${alias}.${column}) = $${values.length}`);
  }
  if (dia) {
    values.push(dia);
    clauses.push(`EXTRACT(DAY FROM ${alias}.${column}) = $${values.length}`);
  }

  return { clauses, values };
}

function buildGenericFilters(filters, alias) {
  const clauses = [];
  const values = [];

  if (filters.auditorId) {
    values.push(filters.auditorId);
    clauses.push(`${alias}.auditor_id = $${values.length}`);
  }
  if (filters.programadorId) {
    values.push(filters.programadorId);
    clauses.push(`${alias}.programador_id = $${values.length}`);
  }
  if (filters.pais) {
    values.push(filters.pais);
    clauses.push(`a.pais = $${values.length}`);
  }

  return { clauses, values };
}

async function getDashboardMetrics(filters = {}) {
  const igpFilters = buildGenericFilters(filters, 'h');
  const igpDateFilters = buildDateFilters(filters, 'h', 'fecha_hallazgo');

  const igpWhere = [...igpFilters.clauses, ...igpDateFilters.clauses];
  const igpValues = [...igpFilters.values, ...igpDateFilters.values];

  const igpWhereClause = igpWhere.length ? `WHERE ${igpWhere.join(' AND ')}` : '';

  const igpStatsQuery = `
    SELECT
      COUNT(*) AS total,
      SUM(CASE WHEN estado = 'Hecho' THEN 1 ELSE 0 END) AS cerrados,
      SUM(CASE WHEN estado = 'Pendiente' THEN 1 ELSE 0 END) AS pendientes,
      SUM(CASE WHEN estado = 'En Proceso' THEN 1 ELSE 0 END) AS en_proceso
    FROM igp_hallazgos h
    LEFT JOIN auditores a ON a.id = h.auditor_id
    ${igpWhereClause}
  `;

  const cumplimientoQuery = `
    SELECT
      COALESCE(ROUND(AVG(CASE WHEN estado = 'Hecho' THEN 100 ELSE 0 END), 2), 0) AS cumplimiento
    FROM igp_hallazgos h
    LEFT JOIN auditores a ON a.id = h.auditor_id
    ${igpWhereClause}
  `;

  const igpPorMesQuery = `
    SELECT
      TO_CHAR(fecha_hallazgo, 'YYYY-MM') AS periodo,
      COUNT(*) AS total
    FROM igp_hallazgos h
    LEFT JOIN auditores a ON a.id = h.auditor_id
    ${igpWhereClause}
    GROUP BY periodo
    ORDER BY periodo
  `;

  const igpPorAreaQuery = `
    SELECT area_problema AS area, COUNT(*) AS total
    FROM igp_hallazgos h
    LEFT JOIN auditores a ON a.id = h.auditor_id
    ${igpWhereClause}
    GROUP BY area_problema
    ORDER BY total DESC
  `;

  const hallazgosPorEstadoQuery = `
    SELECT estado, COUNT(*) AS total
    FROM igp_hallazgos h
    LEFT JOIN auditores a ON a.id = h.auditor_id
    ${igpWhereClause}
    GROUP BY estado
  `;

  const reportFilters = buildGenericFilters(filters, 'r');
  const reportDateFilters = buildDateFilters(filters, 'r', 'fecha_reporte');
  const reportWhere = [...reportFilters.clauses, ...reportDateFilters.clauses];
  const reportValues = [...reportFilters.values, ...reportDateFilters.values];
  const reportWhereClause = reportWhere.length ? `WHERE ${reportWhere.join(' AND ')}` : '';

  const reportPorMesQuery = `
    SELECT TO_CHAR(fecha_reporte, 'YYYY-MM') AS periodo, COUNT(*) AS total
    FROM reportes_subestandar r
    LEFT JOIN auditores a ON a.id = r.auditor_id
    ${reportWhereClause}
    GROUP BY periodo
    ORDER BY periodo
  `;

  const reportPorTipoQuery = `
    SELECT tipo, COUNT(*) AS total
    FROM reportes_subestandar r
    LEFT JOIN auditores a ON a.id = r.auditor_id
    ${reportWhereClause}
    GROUP BY tipo
  `;

  const reportCumplimientoQuery = `
    SELECT COALESCE(ROUND(AVG(cumplimiento), 2), 0) AS cumplimiento
    FROM reportes_subestandar r
    LEFT JOIN auditores a ON a.id = r.auditor_id
    ${reportWhereClause}
  `;

  const [igpStats, cumplimiento, igpMensual, igpArea, igpEstado, reportMensual, reportTipo, reportCumplimiento] = await Promise.all([
    query(igpStatsQuery, igpValues),
    query(cumplimientoQuery, igpValues),
    query(igpPorMesQuery, igpValues),
    query(igpPorAreaQuery, igpValues),
    query(hallazgosPorEstadoQuery, igpValues),
    query(reportPorMesQuery, reportValues),
    query(reportPorTipoQuery, reportValues),
    query(reportCumplimientoQuery, reportValues)
  ]);

  return {
    igp: {
      total: Number(igpStats.rows[0]?.total || 0),
      cerrados: Number(igpStats.rows[0]?.cerrados || 0),
      pendientes: Number(igpStats.rows[0]?.pendientes || 0),
      enProceso: Number(igpStats.rows[0]?.en_proceso || 0),
      cumplimiento: Number(cumplimiento.rows[0]?.cumplimiento || 0),
      porMes: igpMensual.rows,
      porArea: igpArea.rows,
      porEstado: igpEstado.rows
    },
    reportes: {
      porMes: reportMensual.rows,
      porTipo: reportTipo.rows,
      cumplimiento: Number(reportCumplimiento.rows[0]?.cumplimiento || 0)
    }
  };
}

module.exports = {
  getDashboardMetrics
};
