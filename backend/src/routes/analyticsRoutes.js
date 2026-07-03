import { Router } from 'express'
import {
  achievements,
  fullAnalytics,
  monthlyStats,
  overview,
  recommendations,
  skills,
  trends,
  weaknesses,
} from '../controllers/analyticsController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/overview', protect, overview)
router.get('/trends', protect, trends)
router.get('/skills', protect, skills)
router.get('/weaknesses', protect, weaknesses)
router.get('/recommendations', protect, recommendations)
router.get('/achievements', protect, achievements)
router.get('/monthly', protect, monthlyStats)
router.get('/', protect, fullAnalytics)

export default router
