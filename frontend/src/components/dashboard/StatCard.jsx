function StatCard({ icon: Icon, label, value, helper, tone = 'accent' }) {
  const tones = {
    accent: 'bg-indigo-500/10 text-indigo-200 ring-indigo-400/20',
    accentAlt: 'bg-indigo-500/10 text-indigo-200 ring-indigo-400/20',
    emerald: 'bg-indigo-500/10 text-indigo-200 ring-indigo-400/20',
    amber: 'bg-indigo-500/10 text-indigo-200 ring-indigo-400/20',
  }

  return (
    <article className="group rounded-lg border border-white/[0.06] bg-[#1E293B] p-5 shadow-xl shadow-black/15 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-indigo-400/35 hover:bg-[#263449]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-bold text-white">{value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ring-1 ${tones[tone]}`}>
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-500">{helper}</p>
    </article>
  )
}

export default StatCard
