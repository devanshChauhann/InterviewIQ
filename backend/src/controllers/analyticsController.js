import {
  getAchievements,
  getFullAnalytics,
  getMonthlyStats,
  getOverview,
  getRecommendations,
  getSkillAnalytics,
  getTrends,
  getWeaknesses,
} from '../services/analyticsService.js'

export async function overview(request, response, next) {
  try {
    response.status(200).json({
      success: true,
      analytics: await getOverview(request.user._id),
    })
  } catch (error) {
    next(error)
  }
}

export async function trends(request, response, next) {
  try {
    response.status(200).json({
      success: true,
      trends: await getTrends(request.user._id),
    })
  } catch (error) {
    next(error)
  }
}

export async function skills(request, response, next) {
  try {
    response.status(200).json({
      success: true,
      skills: await getSkillAnalytics(request.user._id),
    })
  } catch (error) {
    next(error)
  }
}

export async function weaknesses(request, response, next) {
  try {
    response.status(200).json({
      success: true,
      ...(await getWeaknesses(request.user._id)),
    })
  } catch (error) {
    next(error)
  }
}

export async function recommendations(request, response, next) {
  try {
    response.status(200).json({
      success: true,
      ...(await getRecommendations(request.user._id)),
    })
  } catch (error) {
    next(error)
  }
}

export async function achievements(request, response, next) {
  try {
    response.status(200).json({
      success: true,
      ...(await getAchievements(request.user._id)),
    })
  } catch (error) {
    next(error)
  }
}

export async function monthlyStats(request, response, next) {
  try {
    response.status(200).json({
      success: true,
      monthly: await getMonthlyStats(request.user._id),
    })
  } catch (error) {
    next(error)
  }
}

export async function fullAnalytics(request, response, next) {
  try {
    response.status(200).json({
      success: true,
      analytics: await getFullAnalytics(request.user._id),
    })
  } catch (error) {
    next(error)
  }
}
