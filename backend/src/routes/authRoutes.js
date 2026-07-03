import { Router } from 'express'
import {
  getCurrentUser,
  login,
  register,
  updateProfile,
} from '../controllers/authController.js'
import { protect } from '../middleware/authMiddleware.js'
import { validateRequest } from '../middleware/validateRequest.js'
import {
  loginValidation,
  registerValidation,
  updateProfileValidation,
} from '../validations/authValidation.js'

const router = Router()

router.post('/register', validateRequest(registerValidation), register)
router.post('/login', validateRequest(loginValidation), login)
router.get('/me', protect, getCurrentUser)
router.put('/profile', protect, validateRequest(updateProfileValidation), updateProfile)

export default router
