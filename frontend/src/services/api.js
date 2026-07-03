import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1'
const AUTH_TOKEN_KEY = 'mockinterview_auth_token'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export function getAuthToken() {
  return window.localStorage.getItem(AUTH_TOKEN_KEY)
}

export function setAuthToken(token) {
  if (token) {
    window.localStorage.setItem(AUTH_TOKEN_KEY, token)
    return
  }

  window.localStorage.removeItem(AUTH_TOKEN_KEY)
}

export function parseApiError(error) {
  if (error?.type && error?.message) {
    return error
  }

  if (!error.response) {
    return {
      type: 'NETWORK_ERROR',
      status: null,
      message: 'Network error. Please check your connection and try again.',
      details: null,
    }
  }

  const { status, data } = error.response
  const fallbackMessage = data?.message || 'Something went wrong. Please try again.'

  if (status === 401) {
    return {
      type: 'UNAUTHORIZED',
      status,
      message: 'Your session has expired. Please log in again.',
      details: data,
    }
  }

  if (status === 422 || status === 400) {
    return {
      type: 'VALIDATION_ERROR',
      status,
      message: fallbackMessage,
      details: data?.errors || data,
    }
  }

  if (status >= 500) {
    return {
      type: 'SERVER_ERROR',
      status,
      message: fallbackMessage,
      details: data,
    }
  }

  return {
    type: 'API_ERROR',
    status,
    message: fallbackMessage,
    details: data,
  }
}

export async function requestHandler(request, options = {}) {
  const { fallbackData = null } = options

  try {
    const response = await request()

    return response.data
  } catch (error) {
    const parsedError = parseApiError(error)
    if (fallbackData !== null) return fallbackData
    throw parsedError
  }
}

api.interceptors.request.use(
  (config) => {
    const token = getAuthToken()

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(parseApiError(error)),
)

api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(parseApiError(error)),
)

export default api
