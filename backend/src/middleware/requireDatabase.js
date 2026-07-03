import mongoose from 'mongoose'

export function requireDatabase(_request, response, next) {
  if (mongoose.connection.readyState === 1) {
    next()
    return
  }

  response.status(503).json({
    success: false,
    message: 'Database is unavailable. Check the MongoDB connection and try again.',
  })
}
