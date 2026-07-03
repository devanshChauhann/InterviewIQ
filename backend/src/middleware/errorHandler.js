export function errorHandler(error, _request, response, _next) {
  if (error.code === 11000) {
    return response.status(409).json({
      success: false,
      message: 'A user with this email already exists.',
    })
  }

  if (error.name === 'ValidationError') {
    const errors = Object.fromEntries(
      Object.entries(error.errors).map(([field, value]) => [field, value.message]),
    )

    return response.status(422).json({
      success: false,
      message: 'Validation failed.',
      errors,
    })
  }

  if (error.name === 'CastError') {
    return response.status(400).json({
      success: false,
      message: 'Invalid resource identifier.',
    })
  }

  const statusCode = error.statusCode || 500

  response.status(statusCode).json({
    success: false,
    message: error.message || 'Internal server error',
  })
}
