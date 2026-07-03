import api, { requestHandler } from './api'

// Owns user profile and achievement-related endpoint calls.
const userService = {
  getProfile() {
    return requestHandler(() => api.get('/auth/me'))
  },

  updateProfile(payload) {
    return requestHandler(() => api.put('/auth/profile', payload))
  },

  getAchievements() {
    return requestHandler(() => api.get('/analytics/achievements'))
  },
}

export default userService
