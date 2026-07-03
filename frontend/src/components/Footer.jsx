import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0F172A]/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between lg:px-8">
        <Link to="/" className="text-base font-semibold text-white">
          MockInterview AI
        </Link>
        <p>Practice smarter interviews with real-time AI feedback.</p>
      </div>
    </footer>
  )
}

export default Footer
