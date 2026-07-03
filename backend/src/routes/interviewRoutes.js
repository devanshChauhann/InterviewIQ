import { Router } from 'express'
import {
  createInterview,
  getInterviewById,
  listUserInterviews,
} from '../controllers/interviewController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.post('/create', protect, createInterview)
router.get('/', protect, listUserInterviews)
router.get('/:id', protect, getInterviewById)

export default router
