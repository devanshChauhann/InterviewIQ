function SkillAnalysisCard({ skill, score, suggestion }) {
  return (
    <article className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-5 shadow-xl shadow-black/15 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-indigo-400/35 hover:bg-[#263449]">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-white">{skill}</h3>
        <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-sm font-semibold text-indigo-200">
          {score}%
        </span>
      </div>
      <div className="mt-4 h-2.5 rounded-full bg-[#111827]">
        <div
          className="h-2.5 rounded-full bg-indigo-500"
          style={{ width: `${score}%` }}
        />
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-400">{suggestion}</p>
    </article>
  )
}

export default SkillAnalysisCard
