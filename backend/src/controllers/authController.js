import User from '../models/User.js'
import { generateToken } from '../utils/generateToken.js'

function sendAuthResponse(response, statusCode, user) {
  const token = generateToken(user._id)

  response.status(statusCode).json({
    success: true,
    token,
    user: user.toJSON(),
  })
}

export async function register(request, response, next) {
  try {
    const { fullName, email, password } = request.body
    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return response.status(409).json({
        success: false,
        message: 'A user with this email already exists.',
      })
    }

    const user = await User.create({
      fullName,
      email,
      password,
    })

    sendAuthResponse(response, 201, user)
  } catch (error) {
    next(error)
  }
}

export async function login(request, response, next) {
  try {
    const { email, password } = request.body
    const user = await User.findOne({ email }).select('+password')

    if (!user || !(await user.matchPassword(password))) {
      return response.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      })
    }

    sendAuthResponse(response, 200, user)
  } catch (error) {
    next(error)
  }
}

export async function getCurrentUser(request, response) {
  response.status(200).json({
    success: true,
    user: request.user.toJSON(),
  })
}

export async function updateProfile(request, response, next) {
  try {
    const allowedFields = ['fullName', 'email', 'avatar']
    const updates = {}

    for (const field of allowedFields) {
      if (request.body[field] !== undefined) {
        updates[field] = request.body[field]
      }
    }

    if (updates.email) {
      const existingUser = await User.findOne({
        email: updates.email,
        _id: { $ne: request.user._id },
      })

      if (existingUser) {
        return response.status(409).json({
          success: false,
          message: 'A user with this email already exists.',
        })
      }
    }

    const user = await User.findByIdAndUpdate(request.user._id, updates, {
      new: true,
      runValidators: true,
    })

    response.status(200).json({
      success: true,
      user: user.toJSON(),
    })
  } catch (error) {
    next(error)
  }
}
