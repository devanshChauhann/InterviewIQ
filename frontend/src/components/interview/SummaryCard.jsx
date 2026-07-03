import { FiCheckCircle } from 'react-icons/fi'

function SummaryCard({ summary, errors, onStart, isStarting = false }) {
  const items = [
    ['Role', summary.role || 'Not selected'],
    ['Experience', summary.experience],
    ['Type', summary.type || 'Not selected'],
    ['Difficulty', summary.difficulty],
    ['Skills', summary.skills.length ? summary.skills.join(', ') : 'Not selected'],
    ['Questions', `${summary.questionsCount} questions`],
    ['Duration', summary.duration],
  ]

  return (
    <aside className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl xl:sticky xl:top-24">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-500 text-white">
          <FiCheckCircle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white">Interview Summary</h2>
          <p className="mt-1 text-sm text-slate-400">Updates as you configure your session.</p>
        </div>
      </div>

      <dl className="mt-6 space-y-4">
        {items.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</dt>
            <dd className="mt-2 text-sm font-medium text-white">{value}</dd>
          </div>
        ))}
      </dl>

      {Object.keys(errors).length > 0 && (
        <div className="mt-5 rounded-lg border border-rose-300/20 bg-rose-400/10 p-4 text-sm text-rose-200">
          Complete the required fields before starting.
        </div>
      )}

      <button
        type="button"
        className="mt-6 flex min-h-12 w-full items-center justify-center rounded-lg bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950"
        onClick={onStart}
      >
        {isStarting ? 'Generating...' : 'Start Interview'}
      </button>
    </aside>
  )
}

export default SummaryCard
