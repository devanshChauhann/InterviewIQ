import api, { requestHandler } from './api'

// Manages interview creation, retrieval, and history endpoints.
const interviewService = {
  createInterview(payload) {
    return requestHandler(() => api.post('/interviews/create', payload))
  },

  getInterviewById(interviewId) {
    return requestHandler(() => api.get(`/interviews/${interviewId}`))
  },

  getInterviewHistory(params = {}) {
    return requestHandler(() => api.get('/interviews', { params }))
  },
}

export default interviewService
