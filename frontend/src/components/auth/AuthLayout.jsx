import { Link } from 'react-router-dom'
import { FiCpu } from 'react-icons/fi'

function AuthLayout({ title, subtitle, children, footerText, footerLinkText, footerLinkTo }) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0F172A] text-white">

      <section className="mx-auto grid min-h-screen w-full max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <div className="hidden lg:block">
          <Link to="/" className="inline-flex items-center gap-3 text-xl font-bold">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-500 shadow-lg shadow-black/20">
              <FiCpu className="h-6 w-6" aria-hidden="true" />
            </span>
            MockInterview AI
          </Link>

          <div className="mt-16 max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
              AI interview practice
            </p>
            <h1 className="mt-5 text-5xl font-bold leading-tight">
              Train with sharper prompts and faster feedback.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Prepare for technical, behavioral, and HR rounds in a focused
              workspace built for confident interview practice.
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md">
          <Link to="/" className="mb-8 inline-flex items-center gap-3 text-lg font-bold lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500">
              <FiCpu className="h-5 w-5" aria-hidden="true" />
            </span>
            MockInterview AI
          </Link>

          <div className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">
            <div>
              <h2 className="text-3xl font-bold text-white">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">{subtitle}</p>
            </div>

            {children}

            <p className="mt-8 text-center text-sm text-slate-400">
              {footerText}{' '}
              <Link to={footerLinkTo} className="font-semibold text-indigo-300 hover:text-indigo-200">
                {footerLinkText}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AuthLayout
