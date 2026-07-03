import api, { requestHandler } from './api'

const evaluationService = {
  submitAnswer(payload) {
    return requestHandler(() => api.post('/evaluations/submit', payload))
  },

  completeInterview(interviewId) {
    return requestHandler(() => api.post('/evaluations/complete', { interviewId }))
  },

  getReport(interviewId) {
    return requestHandler(() => api.get(`/evaluations/report/${interviewId}`))
  },
}

export default evaluationService
