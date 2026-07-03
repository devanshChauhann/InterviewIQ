import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function PlaceholderPage({ title }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#0F172A] text-white">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-6 py-20">
        <section className="w-full max-w-2xl rounded-lg border border-white/[0.06] bg-[#1E293B] p-8 text-center shadow-2xl shadow-black/20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">Coming Soon</p>
          <h1 className="mt-4 text-4xl font-bold">{title}</h1>
          <p className="mt-4 text-slate-400">
            This page is wired into the router as a placeholder for the next development step.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg border border-white/[0.08] bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Back to Home
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default PlaceholderPage
