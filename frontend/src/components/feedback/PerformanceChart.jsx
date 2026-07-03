function PerformanceChart({ metrics, comparisons }) {
  return (
    <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-xl shadow-black/15 backdrop-blur">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
          Performance Visualization
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white">Score breakdown</h2>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-5">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-300">{metric.label}</span>
                <span className="font-semibold text-white">{metric.score}%</span>
              </div>
              <div className="mt-3 h-2.5 rounded-full bg-[#111827]">
                <div
                  className="h-2.5 rounded-full bg-indigo-500 shadow-lg shadow-black/20"
                  style={{ width: `${metric.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {comparisons.map((item) => (
            <div key={item.label} className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-4">
              <p className="text-sm text-slate-400">{item.label}</p>
              <div className="mt-3 flex items-end justify-between gap-3">
                <p className="text-3xl font-bold text-white">{item.value}</p>
                <p className="text-sm font-semibold text-emerald-300">{item.delta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PerformanceChart
