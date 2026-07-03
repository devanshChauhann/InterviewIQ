import api, { requestHandler } from './api'

const resumeService = {
  uploadResume(file, onUploadProgress) {
    const formData = new FormData()
    formData.append('resume', file)

    return requestHandler(() =>
      api.post('/resume/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress,
      }),
    )
  },

  getCurrentResume() {
    return requestHandler(() => api.get('/resume/me'))
  },
}

export default resumeService
