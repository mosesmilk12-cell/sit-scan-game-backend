'use strict';

const { HttpError } = require('../utils/httpError');

function notFound(req, res) {
  res.status(404).json({ success: false, error: 'NOT_FOUND', message: 'Endpoint not found.' });
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  const known = error instanceof HttpError;
  if (!known) console.error(error);
  res.status(known ? error.status : 500).json({
    success: false,
    error: known ? error.code : 'INTERNAL_ERROR',
    message: known ? error.message : 'An unexpected error occurred.',
    ...(known && error.details ? { details: error.details } : {})
  });
}

module.exports = { notFound, errorHandler };
