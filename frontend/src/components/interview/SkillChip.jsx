import { FiCheck } from 'react-icons/fi'

function SkillChip({ label, selected, onClick }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-200 ${
        selected
          ? 'border-indigo-400/50 bg-indigo-500/15 text-indigo-100 shadow-lg shadow-black/20'
          : 'border-white/[0.06] bg-[#1E293B] text-slate-300 hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-[#263449]'
      }`}
      onClick={onClick}
    >
      {selected && <FiCheck className="h-4 w-4" aria-hidden="true" />}
      {label}
    </button>
  )
}

export default SkillChip
