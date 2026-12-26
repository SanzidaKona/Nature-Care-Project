export function notFound(req, res) {
  res.status(404).json({ message: 'Route not found' });
}

export function errorHandler(err, req, res, next) {
  if (err.code === 11000) return res.status(409).json({ message: 'Already exists' });
  const status = err.status || (['CastError', 'MulterError'].includes(err.name) ? 400 : 500);
  if (status === 500) console.error(err);
  res.status(status).json({
    message: status === 500 ? 'Server error' : err.message,
    ...(err.details && { details: err.details }),
  });
}
