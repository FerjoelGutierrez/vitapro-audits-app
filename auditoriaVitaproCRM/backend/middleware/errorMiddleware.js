function notFoundHandler(req, res, next) {
  res.status(404).json({ message: 'Endpoint not found' });
}

function errorHandler(err, req, res, next) {
  console.error(err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    message: err.message || 'Internal Server Error',
    details: err.details || undefined
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
