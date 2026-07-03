import api, { requestHandler } from './api'

const analyticsService = {
  getOverview() {
    return requestHandler(() => api.get('/analytics/overview'))
  },
  getTrends() {
    return requestHandler(() => api.get('/analytics/trends'))
  },
  getSkills() {
    return requestHandler(() => api.get('/analytics/skills'))
  },
  getRecommendations() {
    return requestHandler(() => api.get('/analytics/recommendations'))
  },
  getAchievements() {
    return requestHandler(() => api.get('/analytics/achievements'))
  },
  getMonthly() {
    return requestHandler(() => api.get('/analytics/monthly'))
  },
}

export default analyticsService
