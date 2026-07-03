function ScoreCard({ icon: Icon, title, score, helper, large = false }) {
  if (large) {
    return (
      <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">{title}</p>
            <div className="mt-5 flex items-end gap-2">
              <span className="text-6xl font-bold leading-none text-white">{score}</span>
              <span className="pb-2 text-2xl font-semibold text-slate-400">/ 100</span>
            </div>
            <p className="mt-4 text-lg font-semibold text-emerald-300">{helper}</p>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-white/10 text-indigo-200 ring-1 ring-white/10">
            <Icon className="h-7 w-7" aria-hidden="true" />
          </div>
        </div>
      </section>
    )
  }

  return (
    <article className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-5 shadow-xl shadow-black/15 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-indigo-400/35 hover:bg-[#263449]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-bold text-white">{score}%</p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-200 ring-1 ring-white/10">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      <div className="mt-4 h-2 rounded-full bg-[#111827]">
        <div
          className="h-2 rounded-full bg-indigo-500"
          style={{ width: `${score}%` }}
        />
      </div>
      <p className="mt-3 text-sm text-slate-500">{helper}</p>
    </article>
  )
}

export default ScoreCard
