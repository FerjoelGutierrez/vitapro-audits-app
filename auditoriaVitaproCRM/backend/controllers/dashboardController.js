const { getDashboardMetrics } = require('../services/dashboardService');

async function getMetrics(req, res, next) {
  try {
    const metrics = await getDashboardMetrics(req.query);
    res.json(metrics);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getMetrics
};
