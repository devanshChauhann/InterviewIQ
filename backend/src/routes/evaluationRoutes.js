import { Router } from 'express'
import {
  completeInterview,
  getInterviewReport,
  submitAnswer,
} from '../controllers/evaluationController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.post('/submit', protect, submitAnswer)
router.post('/complete', protect, completeInterview)
router.get('/report/:interviewId', protect, getInterviewReport)

export default router
