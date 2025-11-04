const XLSX = require('xlsx');

function buildWorksheetFromJson(data) {
  return XLSX.utils.json_to_sheet(data);
}

function generateWorkbook(sheets) {
  const workbook = XLSX.utils.book_new();
  sheets.forEach(({ name, data }) => {
    const worksheet = buildWorksheetFromJson(data);
    XLSX.utils.book_append_sheet(workbook, worksheet, name);
  });
  return workbook;
}

function exportHistoryToExcel(historyRecords) {
  const workbook = generateWorkbook([
    {
      name: 'Historico',
      data: historyRecords.map((item) => ({
        Tipo: item.tipo,
        ID: item.id,
        Fecha: item.fecha,
        Año: item.anio,
        Mes: item.mes,
        Día: item.dia,
        Descripción: item.descripcion,
        Categoría: item.categoria,
        Estado: item.estado,
        Prioridad: item.prioridad,
        Auditor: item.nombre,
        País: item.pais,
        Cumplimiento: item.cumplimiento,
        Detalle: item.detalle
      }))
    }
  ]);

  return XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
}

function exportDataToCsv(data) {
  const workbook = generateWorkbook([{ name: 'Datos', data }]);
  return XLSX.write(workbook, { type: 'buffer', bookType: 'csv' });
}

module.exports = {
  exportHistoryToExcel,
  exportDataToCsv
};
