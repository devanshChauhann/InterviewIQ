import { FiCalendar, FiZap } from 'react-icons/fi'

function DashboardHeader({ user }) {
  const currentDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())

  return (
    <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-indigo-500 text-xl font-bold text-white shadow-lg shadow-black/20">
            {user.initials}
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-indigo-300">
              <FiZap className="h-4 w-4" aria-hidden="true" />
              {user.greeting}
            </div>
            <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">
              Welcome back, {user.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              Your interview practice dashboard is ready with scores, recent sessions,
              and focused recommendations.
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-3 rounded-lg border border-white/[0.06] bg-[#0F172A]/60 px-4 py-3 text-sm text-slate-300">
          <FiCalendar className="h-4 w-4 text-indigo-300" aria-hidden="true" />
          {currentDate}
        </div>
      </div>
    </section>
  )
}

export default DashboardHeader
