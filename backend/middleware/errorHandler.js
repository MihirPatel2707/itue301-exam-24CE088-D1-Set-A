export function errorHandler(error, req, res, next) {
  const status = error.name === 'ValidationError' || error.name === 'CastError' ? 400 : (error.statusCode || 500);
  const message = error.name === 'ValidationError'
    ? Object.values(error.errors).map(item => item.message).join(', ')
    : error.name === 'CastError' ? 'Invalid resource id' : 'Internal server error';
  res.status(status).json({ success: false, message });
}
