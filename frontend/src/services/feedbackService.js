import api, { requestHandler } from './api'

// Provides evaluation report API entry points.
const feedbackService = {
  getFeedback(interviewId) {
    return requestHandler(() => api.get(`/evaluations/report/${interviewId}`))
  },

  getAnalytics() {
    return requestHandler(() => api.get('/analytics'))
  },

  downloadReport(interviewId) {
    return requestHandler(() => api.get(`/evaluations/report/${interviewId}`))
  },
}

export default feedbackService
