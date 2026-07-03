import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import User from '../models/User.js'

export async function protect(request, response, next) {
  try {
    const authHeader = request.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return response.status(401).json({
        success: false,
        message: 'Authorization token is required.',
      })
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, env.jwtSecret)
    const user = await User.findById(decoded.id)

    if (!user) {
      return response.status(401).json({
        success: false,
        message: 'User for this token no longer exists.',
      })
    }

    request.user = user
    next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return response.status(401).json({
        success: false,
        message: 'Token has expired. Please log in again.',
      })
    }

    if (error.name === 'JsonWebTokenError') {
      return response.status(401).json({
        success: false,
        message: 'Invalid token. Please log in again.',
      })
    }

    next(error)
  }
}
