import { FiFilter, FiSearch } from 'react-icons/fi'

function HistoryFilters({ filters, onChange, typeOptions, difficultyOptions }) {
  const inputClass =
    'min-h-11 w-full rounded-lg border border-white/[0.06] bg-[#0F172A]/70 px-4 py-2 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30'

  return (
    <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-5 shadow-xl shadow-black/15 backdrop-blur">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-200 ring-1 ring-indigo-400/20">
          <FiFilter className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Search & Filters</h2>
          <p className="mt-1 text-sm text-slate-400">Find sessions by role, type, score, date, or difficulty.</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr_0.8fr_0.8fr]">
        <label className="relative">
          <span className="sr-only">Search interviews</span>
          <FiSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <input
            type="text"
            value={filters.search}
            onChange={(event) => onChange('search', event.target.value)}
            placeholder="Search role or type..."
            className={`${inputClass} pl-10`}
          />
        </label>

        <label>
          <span className="sr-only">Date filter</span>
          <select value={filters.date} onChange={(event) => onChange('date', event.target.value)} className={inputClass}>
            <option value="All">All Dates</option>
            <option value="This Month">This Month</option>
            <option value="Last Month">Last Month</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Score range filter</span>
          <select value={filters.scoreRange} onChange={(event) => onChange('scoreRange', event.target.value)} className={inputClass}>
            <option value="All">All Scores</option>
            <option value="90+">90+</option>
            <option value="80-89">80-89</option>
            <option value="70-79">70-79</option>
            <option value="Below 70">Below 70</option>
          </select>
        </label>

        <label>
          <span className="sr-only">Interview type filter</span>
          <select value={filters.type} onChange={(event) => onChange('type', event.target.value)} className={inputClass}>
            <option value="All">All Types</option>
            {typeOptions.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="sr-only">Difficulty filter</span>
          <select value={filters.difficulty} onChange={(event) => onChange('difficulty', event.target.value)} className={inputClass}>
            <option value="All">All Levels</option>
            {difficultyOptions.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficulty}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="sr-only">Sort interviews</span>
          <select value={filters.sort} onChange={(event) => onChange('sort', event.target.value)} className={inputClass}>
            <option value="Latest">Latest</option>
            <option value="Highest Score">Highest Score</option>
            <option value="Lowest Score">Lowest Score</option>
          </select>
        </label>
      </div>
    </section>
  )
}

export default HistoryFilters
