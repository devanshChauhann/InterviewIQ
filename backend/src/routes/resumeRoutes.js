import { Router } from 'express'
import {
  getCurrentUserResume,
  getResumeById,
  uploadResume,
} from '../controllers/resumeController.js'
import { protect } from '../middleware/authMiddleware.js'
import { handleUploadErrors } from '../middleware/uploadMiddleware.js'

const router = Router()

router.post('/upload', protect, handleUploadErrors, uploadResume)
router.get('/me', protect, getCurrentUserResume)
router.get('/:id', protect, getResumeById)

export default router
