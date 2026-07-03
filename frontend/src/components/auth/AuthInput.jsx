function AuthInput({ label, error, id, className = '', ...props }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-slate-200">
        {label}
      </label>
      <input
        id={id}
        className={`mt-2 block w-full rounded-lg border bg-[#0F172A]/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:ring-2 ${
          error
            ? 'border-rose-400/70 focus:border-rose-300 focus:ring-rose-300/30'
            : 'border-white/[0.06] focus:border-indigo-400 focus:ring-indigo-400/30'
        }`}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-rose-300">
          {error}
        </p>
      )}
    </div>
  )
}

export default AuthInput
