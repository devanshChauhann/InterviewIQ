import { Link } from 'react-router-dom'

const variants = {
  primary:
    'bg-indigo-500 text-white shadow-lg shadow-black/20 hover:bg-indigo-600',
  secondary:
    'border border-white/[0.08] bg-white/5 text-slate-100 hover:border-indigo-400/50 hover:bg-white/10',
}

function Button({ children, to, variant = 'primary', className = '', ...props }) {
  const classes = `inline-flex min-h-12 items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950 ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
