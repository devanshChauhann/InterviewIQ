import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthInput from '../components/auth/AuthInput'
import AuthLayout from '../components/auth/AuthLayout'
import PasswordInput from '../components/auth/PasswordInput'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const toast = useToast()
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setValues((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const validate = () => {
    const nextErrors = {}

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.'
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!emailPattern.test(values.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!values.password) {
      nextErrors.password = 'Password is required.'
    } else if (values.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.'
    }

    if (!values.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.'
    } else if (values.confirmPassword !== values.password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    try {
      await register({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      })
      toast.success('Account created successfully.')
      navigate('/dashboard')
    } catch (error) {
      toast.error(error.message || 'Registration failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start practicing interviews with guided AI feedback."
      footerText="Already have an account?"
      footerLinkText="Login"
      footerLinkTo="/login"
    >
      <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
        <AuthInput
          id="register-name"
          label="Full Name"
          name="fullName"
          type="text"
          placeholder="Aryan Sharma"
          autoComplete="name"
          value={values.fullName}
          error={errors.fullName}
          onChange={updateField}
        />

        <AuthInput
          id="register-email"
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={updateField}
        />

        <PasswordInput
          id="register-password"
          label="Password"
          name="password"
          placeholder="Create a password"
          autoComplete="new-password"
          value={values.password}
          error={errors.password}
          onChange={updateField}
        />

        <PasswordInput
          id="register-confirm-password"
          label="Confirm Password"
          name="confirmPassword"
          placeholder="Confirm your password"
          autoComplete="new-password"
          value={values.confirmPassword}
          error={errors.confirmPassword}
          onChange={updateField}
        />

        <button
          type="submit"
          className="flex min-h-12 w-full items-center justify-center rounded-lg bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950"
        >
          {isSubmitting ? 'Creating account...' : 'Create Account'}
        </button>
      </form>
    </AuthLayout>
  )
}
