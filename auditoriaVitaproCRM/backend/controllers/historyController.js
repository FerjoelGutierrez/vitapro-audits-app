const { getHistoryRecords } = require('../services/historyService');
const { exportHistoryToExcel, exportDataToCsv } = require('../services/exportService');

async function list(req, res, next) {
  try {
    const records = await getHistoryRecords(req.query);
    res.json(records);
  } catch (error) {
    next(error);
  }
}

async function exportHistory(req, res, next) {
  try {
    const format = (req.query.format || 'xlsx').toLowerCase();
    const records = await getHistoryRecords(req.query);

    if (format === 'csv') {
      const buffer = exportDataToCsv(records);
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="historico.csv"');
      return res.send(buffer);
    }

    const buffer = exportHistoryToExcel(records);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="historico.xlsx"');
    res.send(buffer);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  list,
  exportHistory
};
