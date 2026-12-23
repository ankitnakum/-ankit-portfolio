export function notFoundHandler(_req, res) {
  res.status(404).json({ message: 'API endpoint not found' });
}

export function errorHandler(err, _req, res, _next) {
  console.error('[Error]', err.message);
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'File size exceeds allowed limit.' });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: 'Duplicate entry already exists.' });
  }
  return res.status(err.status || 500).json({
    message: err.message || 'Internal server error',
  });
}
