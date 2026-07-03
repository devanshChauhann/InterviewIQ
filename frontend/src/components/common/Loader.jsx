function Loader({ label = 'Loading', size = 'md' }) {
  const sizes = {
    sm: 'h-5 w-5 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-4',
  }

  return (
    <div className="inline-flex items-center gap-3" role="status" aria-live="polite">
      <span
        className={`${sizes[size]} animate-spin rounded-full border-slate-700 border-t-indigo-400`}
        aria-hidden="true"
      />
      <span className="text-sm font-medium text-slate-300">{label}</span>
    </div>
  )
}

export default Loader
