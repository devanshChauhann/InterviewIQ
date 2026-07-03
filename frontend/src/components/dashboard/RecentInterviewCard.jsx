import { FiCheckCircle, FiClock } from 'react-icons/fi'

function RecentInterviewCard({ role, date, score, status }) {
  const isCompleted = status === 'Completed'

  return (
    <article className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-5 shadow-xl shadow-black/15 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-indigo-400/35 hover:bg-[#263449]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{role}</h3>
          <p className="mt-2 text-sm text-slate-400">{date}</p>
        </div>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
            isCompleted
              ? 'bg-emerald-400/10 text-emerald-300'
              : 'bg-amber-400/10 text-amber-300'
          }`}
        >
          {isCompleted ? <FiCheckCircle className="h-3.5 w-3.5" /> : <FiClock className="h-3.5 w-3.5" />}
          {status}
        </span>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Score</span>
          <span className="font-semibold text-white">{score}%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-[#111827]">
          <div
            className="h-2 rounded-full bg-indigo-500"
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
    </article>
  )
}

export default RecentInterviewCard
