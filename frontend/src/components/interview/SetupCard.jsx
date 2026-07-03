function SetupCard({ icon: Icon, title, description, children, className = '' }) {
  return (
    <section className={`rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-xl shadow-black/15 backdrop-blur-xl ${className}`}>
      <div className="mb-5 flex items-start gap-4">
        {Icon && (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-200 ring-1 ring-white/10">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
        <div>
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          {description && <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}

export default SetupCard
