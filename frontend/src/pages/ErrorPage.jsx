import { Link } from 'react-router-dom'
import { FiAlertTriangle, FiHome } from 'react-icons/fi'

function ErrorPage({
  code = '404',
  title = 'Page not found',
  message = 'The page you are looking for does not exist or has moved.',
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0F172A] px-6 py-12 text-white">
      <section className="w-full max-w-xl rounded-lg border border-white/[0.06] bg-[#1E293B] p-8 text-center shadow-2xl shadow-black/30 backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-amber-400/10 text-amber-200 ring-1 ring-amber-300/20">
          <FiAlertTriangle className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
          Error {code}
        </p>
        <h1 className="mt-3 text-3xl font-bold text-white">{title}</h1>
        <p className="mt-4 text-sm leading-6 text-slate-400">{message}</p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-indigo-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950"
        >
          <FiHome className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </section>
    </main>
  )
}

export default ErrorPage
