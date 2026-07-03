import { Link } from 'react-router-dom'

function QuickActionCard({ icon: Icon, title, description, to }) {
  return (
    <Link
      to={to}
      className="group rounded-lg border border-white/[0.06] bg-[#1E293B] p-5 shadow-xl shadow-black/15 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-indigo-400/35 hover:bg-[#263449]"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-200 ring-1 ring-white/10 transition group-hover:scale-105">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
    </Link>
  )
}

export default QuickActionCard
