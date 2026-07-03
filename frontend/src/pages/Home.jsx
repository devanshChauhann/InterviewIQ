import {
  FiBriefcase,
  FiCheckCircle,
  FiCpu,
  FiFileText,
  FiMic,
  FiPlayCircle,
  FiUpload,
} from 'react-icons/fi'
import FeatureCard from '../components/FeatureCard'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import Navbar from '../components/Navbar'

const features = [
  {
    icon: FiCpu,
    title: 'AI Generated Questions',
    description: 'Practice with role-aware questions tailored to technical, behavioral, and HR rounds.',
  },
  {
    icon: FiMic,
    title: 'Voice Interview Practice',
    description: 'Build confidence with spoken responses that feel closer to real interview pressure.',
  },
  {
    icon: FiFileText,
    title: 'Resume-Based Interviews',
    description: 'Turn your resume into focused prompts about projects, skills, impact, and ownership.',
  },
  {
    icon: FiCheckCircle,
    title: 'Instant Feedback',
    description: 'Review structure, clarity, confidence, and answer depth immediately after practice.',
  },
]

const steps = [
  { icon: FiUpload, title: 'Upload Resume' },
  { icon: FiBriefcase, title: 'Choose Job Role' },
  { icon: FiPlayCircle, title: 'Start Interview' },
  { icon: FiCheckCircle, title: 'Get AI Feedback' },
]

function Home() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <Navbar />
      <main>
        <Hero />

        <section id="features" className="border-y border-white/[0.06] bg-white/[0.02] py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">Features</p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                Everything you need to rehearse with purpose.
              </h2>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <FeatureCard key={feature.title} {...feature} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">How It Works</p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                From resume to feedback in four simple steps.
              </h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-4">
              {steps.map((step, index) => (
                <article key={step.title} className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-200 ring-1 ring-indigo-400/20">
                      <step.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-semibold text-slate-500">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-white">{step.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Home
