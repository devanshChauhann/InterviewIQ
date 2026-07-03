function FeedbackSection({ title, icon: Icon, items, tone = 'accent' }) {
  const tones = {
    accent: 'text-indigo-300 bg-indigo-500/10 ring-indigo-400/20',
    rose: 'text-rose-300 bg-rose-400/10 ring-rose-300/20',
    emerald: 'text-emerald-300 bg-emerald-400/10 ring-emerald-300/20',
  }

  return (
    <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-xl shadow-black/15 backdrop-blur">
      <div className="flex items-center gap-3">
        <div className={`flex h-11 w-11 items-center justify-center rounded-lg ring-1 ${tones[tone]}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-semibold text-white">{title}</h2>
      </div>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 px-4 py-3 text-sm text-slate-300">
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default FeedbackSection
