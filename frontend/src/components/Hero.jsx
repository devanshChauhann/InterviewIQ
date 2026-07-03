import { FiActivity, FiArrowRight, FiMessageSquare } from 'react-icons/fi'
import Button from './Button'

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-16 md:pb-28 md:pt-24 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/5 px-4 py-2 text-sm text-indigo-200">
            <FiActivity className="h-4 w-4" aria-hidden="true" />
            AI interview practice for modern hiring
          </div>
          <h1 className="max-w-4xl text-5xl font-bold leading-tight text-white md:text-7xl">
            Master Your Interviews with AI
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Practice technical, behavioral, and HR interviews with real-time AI
            feedback.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/interview-setup">
              Start Free Interview
              <FiArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="#features" variant="secondary">
              Learn More
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-lg border border-white/[0.06] bg-[#111827]/80 p-4 shadow-2xl shadow-black/20 backdrop-blur">
            <div className="rounded-lg bg-[#0F172A] p-5">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                <div>
                  <p className="text-sm font-semibold text-white">Live Mock Session</p>
                  <p className="text-xs text-slate-500">Frontend Engineer</p>
                </div>
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  Recording
                </span>
              </div>
              <div className="mt-5 space-y-4">
                <div className="rounded-lg border border-indigo-400/20 bg-indigo-500/10 p-4">
                  <div className="flex items-start gap-3">
                    <FiMessageSquare className="mt-1 h-5 w-5 text-indigo-200" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-indigo-100">AI Interviewer</p>
                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        Walk me through a recent project where you improved performance.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {['Clarity', 'Depth', 'Confidence'].map((metric, index) => (
                    <div key={metric} className="rounded-lg bg-[#1E293B] p-4 ring-1 ring-white/10">
                      <p className="text-xs text-slate-500">{metric}</p>
                      <p className="mt-2 text-2xl font-semibold text-white">{86 + index * 4}%</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg bg-[#1E293B] p-4 ring-1 ring-white/10">
                  <p className="text-sm font-medium text-white">Feedback Preview</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Strong structure. Add one measurable result and shorten the opening setup.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
