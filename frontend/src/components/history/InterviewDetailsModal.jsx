import { Link } from 'react-router-dom'
import { FiCheckCircle, FiX } from 'react-icons/fi'

function InterviewDetailsModal({ interview, onClose }) {
  if (!interview) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F172A]/80 px-6 py-8 backdrop-blur-sm">
      <section className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-lg border border-white/[0.06] bg-[#0F172A] p-6 shadow-2xl shadow-black/40">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
              Interview Details
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">{interview.role}</h2>
            <p className="mt-2 text-sm text-slate-400">
              {interview.type} • {interview.difficulty} • {interview.dateLabel}
            </p>
          </div>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.06] text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Close details"
            onClick={onClose}
          >
            <FiX className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <SummaryItem label="Score" value={`${interview.score}%`} />
          <SummaryItem label="Duration" value={interview.duration} />
          <SummaryItem label="Questions" value={interview.questionsAttempted} />
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <DetailList title="Strengths" items={interview.strengths} tone="emerald" />
          <DetailList title="Weaknesses" items={interview.weaknesses} tone="rose" />
        </div>

        <div className="mt-6 rounded-lg border border-white/[0.06] bg-[#1E293B] p-5">
          <h3 className="text-lg font-semibold text-white">Feedback Snapshot</h3>
          <p className="mt-3 text-sm leading-6 text-slate-400">{interview.feedbackSnapshot}</p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            className="min-h-11 rounded-lg border border-white/[0.06] bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            onClick={onClose}
          >
            Continue Browsing
          </button>
          <Link
            to="/feedback"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600"
          >
            View Full Feedback
          </Link>
        </div>
      </section>
    </div>
  )
}

function SummaryItem({ label, value }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</p>
      <p className="mt-2 text-lg font-bold text-white">{value}</p>
    </div>
  )
}

function DetailList({ title, items, tone }) {
  const color = tone === 'emerald' ? 'text-emerald-300' : 'text-rose-300'

  return (
    <div className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-5">
      <h3 className={`text-lg font-semibold ${color}`}>{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
            <FiCheckCircle className={`mt-1 h-4 w-4 shrink-0 ${color}`} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default InterviewDetailsModal
