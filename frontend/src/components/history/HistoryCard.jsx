import { Link } from 'react-router-dom'
import { FiCalendar, FiClock, FiEye, FiRefreshCw } from 'react-icons/fi'

function HistoryCard({ interview, onViewDetails }) {
  const statusClass =
    interview.status === 'Completed'
      ? 'bg-emerald-400/10 text-emerald-300'
      : 'bg-amber-400/10 text-amber-300'

  return (
    <article className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-5 shadow-xl shadow-black/15 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-indigo-400/35 hover:bg-[#263449]">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-xl font-semibold text-white">{interview.role}</h3>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass}`}>
              {interview.status}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-400">{interview.type} Interview</p>
        </div>
        <div className="rounded-lg bg-[#111827] px-4 py-3 text-center ring-1 ring-white/10">
          <p className="text-xs text-slate-400">Score</p>
          <p className="mt-1 text-2xl font-bold text-white">{interview.score}%</p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-3 text-sm text-slate-300">
          <FiCalendar className="mb-2 h-4 w-4 text-indigo-300" aria-hidden="true" />
          {interview.dateLabel}
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-3 text-sm text-slate-300">
          <FiClock className="mb-2 h-4 w-4 text-indigo-300" aria-hidden="true" />
          {interview.duration}
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-3 text-sm text-slate-300">
          Difficulty
          <p className="mt-2 font-semibold text-white">{interview.difficulty}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-indigo-400/50 hover:bg-white/10"
          onClick={() => onViewDetails(interview)}
        >
          <FiEye className="h-4 w-4" aria-hidden="true" />
          View Details
        </button>
        <Link
          to="/interview-setup"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#0F172A]/60 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-indigo-400/50 hover:bg-white/10"
        >
          <FiRefreshCw className="h-4 w-4" aria-hidden="true" />
          Retake Interview
        </Link>
        <Link
          to={`/feedback?interviewId=${interview.id}`}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600"
        >
          View Full Feedback
        </Link>
      </div>
    </article>
  )
}

export default HistoryCard

