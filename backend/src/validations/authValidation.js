const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const registerValidation = [
  {
    field: 'fullName',
    validate: (value) => {
      if (!value || typeof value !== 'string' || !value.trim()) {
        return 'Full name is required.'
      }

      if (value.trim().length < 2) {
        return 'Full name must be at least 2 characters.'
      }

      return null
    },
  },
  {
    field: 'email',
    validate: (value) => {
      if (!value || typeof value !== 'string' || !value.trim()) {
        return 'Email is required.'
      }

      if (!emailRegex.test(value)) {
        return 'Please provide a valid email address.'
      }

      return null
    },
  },
  {
    field: 'password',
    validate: (value) => {
      if (!value || typeof value !== 'string') {
        return 'Password is required.'
      }

      if (value.length < 8) {
        return 'Password must be at least 8 characters.'
      }

      return null
    },
  },
]

export const loginValidation = [
  {
    field: 'email',
    validate: (value) => {
      if (!value || typeof value !== 'string' || !value.trim()) {
        return 'Email is required.'
      }

      if (!emailRegex.test(value)) {
        return 'Please provide a valid email address.'
      }

      return null
    },
  },
  {
    field: 'password',
    validate: (value) => {
      if (!value || typeof value !== 'string') {
        return 'Password is required.'
      }

      return null
    },
  },
]

export const updateProfileValidation = [
  {
    field: 'fullName',
    validate: (value) => {
      if (value === undefined) return null
      if (typeof value !== 'string' || value.trim().length < 2) {
        return 'Full name must be at least 2 characters.'
      }
      return null
    },
  },
  {
    field: 'email',
    validate: (value) => {
      if (value === undefined) return null
      if (typeof value !== 'string' || !emailRegex.test(value)) {
        return 'Please provide a valid email address.'
      }
      return null
    },
  },
]
