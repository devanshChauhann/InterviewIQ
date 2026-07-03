function ProgressTracker({ current, total, progress }) {
  return (
    <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-5 shadow-xl shadow-black/15 backdrop-blur">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="font-semibold text-white">
          Question {current} of {total}
        </span>
        <span className="text-indigo-300">{progress}% completed</span>
      </div>
      <div className="mt-4 h-2.5 rounded-full bg-[#111827]">
        <div
          className="h-2.5 rounded-full bg-indigo-500 shadow-lg shadow-black/20 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </section>
  )
}

export default ProgressTracker
