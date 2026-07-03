import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FcGoogle } from 'react-icons/fc'
import AuthInput from '../components/auth/AuthInput'
import AuthLayout from '../components/auth/AuthLayout'
import PasswordInput from '../components/auth/PasswordInput'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const toast = useToast()
  const [values, setValues] = useState({
    email: '',
    password: '',
    remember: false,
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const updateField = (event) => {
    const { name, value, checked, type } = event.target
    setValues((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const validate = () => {
    const nextErrors = {}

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

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    try {
      await login({ email: values.email, password: values.password })
      toast.success('Logged in successfully.')
      navigate('/dashboard')
    } catch (error) {
      toast.error(error.message || 'Login failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to continue your AI mock interview practice."
      footerText="New to MockInterview AI?"
      footerLinkText="Create an account"
      footerLinkTo="/register"
    >
      <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
        <AuthInput
          id="login-email"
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
          id="login-password"
          label="Password"
          name="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={values.password}
          error={errors.password}
          onChange={updateField}
        />

        <div className="flex items-center justify-between gap-4 text-sm">
          <label className="flex items-center gap-3 text-slate-300">
            <input
              name="remember"
              type="checkbox"
              checked={values.remember}
              onChange={updateField}
              className="h-4 w-4 rounded border-white/20 bg-[#0F172A] text-indigo-400 accent-indigo-500"
            />
            Remember me
          </label>
          <Link to="/login" className="font-medium text-indigo-300 hover:text-indigo-200">
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          className="flex min-h-12 w-full items-center justify-center rounded-lg bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950"
        >
          {isSubmitting ? 'Logging in...' : 'Login'}
        </button>

        <button
          type="button"
          className="flex min-h-12 w-full items-center justify-center gap-3 rounded-lg border border-white/[0.06] bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950"
        >
          <FcGoogle className="h-5 w-5" aria-hidden="true" />
          Continue with Google
        </button>
      </form>
    </AuthLayout>
  )
}
