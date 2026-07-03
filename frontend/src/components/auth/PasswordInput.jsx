import { useState } from 'react'
import { FiEye, FiEyeOff } from 'react-icons/fi'

function PasswordInput({ label, error, id, className = '', ...props }) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-slate-200">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          type={isVisible ? 'text' : 'password'}
          className={`block w-full rounded-lg border bg-[#0F172A]/70 px-4 py-3 pr-12 text-sm text-white outline-none transition placeholder:text-slate-600 focus:ring-2 ${
            error
              ? 'border-rose-400/70 focus:border-rose-300 focus:ring-rose-300/30'
              : 'border-white/[0.06] focus:border-indigo-400 focus:ring-indigo-400/30'
          }`}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        <button
          type="button"
          className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          onClick={() => setIsVisible((value) => !value)}
        >
          {isVisible ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-rose-300">
          {error}
        </p>
      )}
    </div>
  )
}

export default PasswordInput
