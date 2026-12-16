/**
 * Centralized JSON error handling middleware.
 */
export function errorHandler(err, req, res, _next) {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: 'Request body contains malformed JSON.'
      }
    });
  }

  if (err?.type === 'entity.too.large') {
    return res.status(413).json({
      success: false,
      error: {
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Request body exceeds the 100kb size limit.'
      }
    });
  }

  const statusCode = err?.statusCode || err?.status || 500;
  if (statusCode >= 500) {
    console.error('[Error]', err);
    return res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected server error occurred.'
      }
    });
  }

  return res.status(statusCode).json({
    success: false,
    error: {
      code: err?.code || 'REQUEST_ERROR',
      message: err?.message || 'Request could not be processed.'
    }
  });
}
