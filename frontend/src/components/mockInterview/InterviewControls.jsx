import { FiChevronLeft, FiChevronRight, FiFlag, FiSkipForward } from 'react-icons/fi'

function InterviewControls({ isFirst, isLast, onPrevious, onNext, onSkip, onEnd }) {
  const disabledClass = 'disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0'

  return (
    <section className="grid gap-3 rounded-lg border border-white/[0.06] bg-[#1E293B] p-4 shadow-xl shadow-black/15 backdrop-blur sm:grid-cols-2 xl:grid-cols-4">
      <button
        type="button"
        disabled={isFirst}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/[0.06] bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10 ${disabledClass}`}
        onClick={onPrevious}
      >
        <FiChevronLeft className="h-4 w-4" aria-hidden="true" />
        Previous Question
      </button>
      <button
        type="button"
        disabled={isLast}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-indigo-600 ${disabledClass}`}
        onClick={onNext}
      >
        Next Question
        <FiChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-amber-300/20 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-200 transition hover:-translate-y-0.5 hover:bg-amber-400/15"
        onClick={onSkip}
      >
        <FiSkipForward className="h-4 w-4" aria-hidden="true" />
        Skip Question
      </button>
      <button
        type="button"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-rose-300/20 bg-rose-400/10 px-4 py-2 text-sm font-semibold text-rose-200 transition hover:-translate-y-0.5 hover:bg-rose-400/15"
        onClick={onEnd}
      >
        <FiFlag className="h-4 w-4" aria-hidden="true" />
        End Interview
      </button>
    </section>
  )
}

export default InterviewControls
