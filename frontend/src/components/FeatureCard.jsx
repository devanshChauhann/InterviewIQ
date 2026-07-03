function FeatureCard({ icon: Icon, title, description }) {
  return (
    <article className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-xl shadow-black/20 backdrop-blur transition hover:-translate-y-1 hover:border-indigo-400/35 hover:bg-[#1E293B]">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-200 ring-1 ring-white/10">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
    </article>
  )
}

export default FeatureCard
