import api, { requestHandler, setAuthToken } from './api'

// Handles JWT authentication endpoints.
const authService = {
  async login(credentials) {
    const data = await requestHandler(() => api.post('/auth/login', credentials))
    setAuthToken(data.token)
    return data
  },

  async register(payload) {
    const data = await requestHandler(() => api.post('/auth/register', payload))
    setAuthToken(data.token)
    return data
  },

  logout() {
    setAuthToken(null)
    return Promise.resolve({ success: true })
  },

  getCurrentUser() {
    return requestHandler(() => api.get('/auth/me'))
  },

  updateProfile(payload) {
    return requestHandler(() => api.put('/auth/profile', payload))
  },
}

export default authService
