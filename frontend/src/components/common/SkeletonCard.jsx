function SkeletonCard({ rows = 3 }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-5 shadow-xl shadow-black/15 backdrop-blur">
      <div className="h-10 w-10 animate-pulse rounded-lg bg-white/10" />
      <div className="mt-5 h-4 w-2/3 animate-pulse rounded-full bg-white/10" />
      <div className="mt-4 space-y-3">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="h-3 animate-pulse rounded-full bg-white/10"
            style={{ width: `${92 - index * 14}%` }}
          />
        ))}
      </div>
    </div>
  )
}

export default SkeletonCard
