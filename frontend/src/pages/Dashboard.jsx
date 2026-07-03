import { useEffect, useMemo, useState } from 'react'
import {
  FiAward,
  FiBarChart2,
  FiBookOpen,
  FiBriefcase,
  FiClock,
  FiCode,
  FiFileText,
  FiLayers,
  FiMessageCircle,
  FiPlayCircle,
  FiTrendingUp,
  FiUpload,
} from 'react-icons/fi'
import DashboardHeader from '../components/dashboard/DashboardHeader'
import QuickActionCard from '../components/dashboard/QuickActionCard'
import RecentInterviewCard from '../components/dashboard/RecentInterviewCard'
import StatCard from '../components/dashboard/StatCard'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import analyticsService from '../services/analyticsService'
import interviewService from '../services/interviewService'

const dashboardData = {
  user: {
    name: 'Aryan',
    initials: 'AS',
    greeting: 'Ready for your next practice round?',
  },
  stats: [
    {
      label: 'Total Interviews',
      value: '24',
      helper: '+6 sessions this month',
      icon: FiBriefcase,
      tone: 'accent',
    },
    {
      label: 'Average Score',
      value: '86%',
      helper: '4% improvement from last week',
      icon: FiBarChart2,
      tone: 'accent',
    },
    {
      label: 'Practice Hours',
      value: '18.5h',
      helper: 'Across mock interview sessions',
      icon: FiClock,
      tone: 'emerald',
    },
    {
      label: 'Global Rank',
      value: '#1,284',
      helper: 'Top 12% of active learners',
      icon: FiAward,
      tone: 'amber',
    },
  ],
  recentInterviews: [
    {
      role: 'Frontend Developer',
      date: 'June 10, 2026',
      score: 88,
      status: 'Completed',
    },
    {
      role: 'React Engineer',
      date: 'June 8, 2026',
      score: 82,
      status: 'Completed',
    },
    {
      role: 'System Design Round',
      date: 'June 6, 2026',
      score: 74,
      status: 'Review',
    },
  ],
  performance: [
    { label: 'Technical Skills', value: 84 },
    { label: 'Communication', value: 78 },
    { label: 'Problem Solving', value: 88 },
    { label: 'Confidence', value: 81 },
  ],
  quickActions: [
    {
      title: 'Start New Interview',
      description: 'Launch a fresh AI-led mock interview session.',
      icon: FiPlayCircle,
      to: '/interview-setup',
    },
    {
      title: 'Upload Resume',
      description: 'Personalize questions using your latest resume.',
      icon: FiUpload,
      to: '/interview-setup',
    },
    {
      title: 'View Feedback',
      description: 'Review insights from completed interviews.',
      icon: FiFileText,
      to: '/feedback',
    },
    {
      title: 'Interview History',
      description: 'Track past practice rounds and progress.',
      icon: FiTrendingUp,
      to: '/dashboard',
    },
  ],
  recommendations: [
    {
      title: 'DSA',
      description: 'Practice arrays, trees, graphs, and complexity analysis.',
      icon: FiCode,
    },
    {
      title: 'React',
      description: 'Sharpen hooks, state management, and component patterns.',
      icon: FiLayers,
    },
    {
      title: 'System Design',
      description: 'Work through scalable architecture and tradeoffs.',
      icon: FiBookOpen,
    },
    {
      title: 'HR Interview',
      description: 'Improve storytelling, motivation, and behavioral answers.',
      icon: FiMessageCircle,
    },
  ],
}

export default function Dashboard() {
  const { user } = useAuth()
  const toast = useToast()
  const [overview, setOverview] = useState(null)
  const [skills, setSkills] = useState({})
  const [recommendations, setRecommendations] = useState([])
  const [recentInterviews, setRecentInterviews] = useState([])

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [overviewData, skillsData, recommendationsData, historyData] = await Promise.all([
          analyticsService.getOverview(),
          analyticsService.getSkills(),
          analyticsService.getRecommendations(),
          interviewService.getInterviewHistory(),
        ])

        setOverview(overviewData.analytics)
        setSkills(skillsData.skills || {})
        setRecommendations(recommendationsData.recommendations || [])
        setRecentInterviews(historyData.interviews || [])
      } catch (error) {
        toast.error(error.message || 'Unable to load dashboard.')
      }
    }

    loadDashboard()
  }, [toast])

  const stats = useMemo(
    () => [
      {
        label: 'Total Interviews',
        value: overview?.totalInterviews ?? 0,
        helper: 'All practice sessions',
        icon: FiBriefcase,
        tone: 'accent',
      },
      {
        label: 'Average Score',
        value: `${overview?.averageScore ?? 0}%`,
        helper: 'Across completed interviews',
        icon: FiBarChart2,
        tone: 'accent',
      },
      {
        label: 'Practice Hours',
        value: `${overview?.practiceHours ?? 0}h`,
        helper: 'Estimated from answered questions',
        icon: FiClock,
        tone: 'emerald',
      },
      {
        label: 'Best Score',
        value: `${overview?.bestScore ?? 0}%`,
        helper: 'Highest completed interview',
        icon: FiAward,
        tone: 'amber',
      },
    ],
    [overview],
  )
  const performance = Object.entries(skills).slice(0, 4).map(([label, value]) => ({ label, value }))
  const practiceRecommendations = (recommendations.length ? recommendations : dashboardData.recommendations.map((item) => item.title)).slice(0, 4)

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <Navbar />

      <main className="relative overflow-hidden">

        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
          <DashboardHeader user={{ name: user?.name || 'User', initials: user?.initials || 'U', greeting: 'Ready for your next practice round?' }} />

          <section className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </section>

          <div className="mt-8 grid gap-8 xl:grid-cols-[1.35fr_0.85fr]">
            <section>
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
                    Recent Interviews
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">Latest practice sessions</h2>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
                {recentInterviews.slice(0, 3).map((interview) => (
                  <RecentInterviewCard
                    key={interview._id}
                    role={interview.jobRole}
                    date={interview.createdAt ? new Date(interview.createdAt).toLocaleDateString() : 'Recently'}
                    score={interview.finalReport?.overallScore || 0}
                    status={interview.status}
                  />
                ))}
                {recentInterviews.length === 0 && <p className="text-sm text-slate-400">No interviews yet.</p>}
              </div>
            </section>

            <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-xl shadow-black/15 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
                Performance
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">Overview</h2>
              <div className="mt-7 space-y-6">
                {(performance.length ? performance : dashboardData.performance).map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-300">{item.label}</span>
                      <span className="font-semibold text-white">{item.value}%</span>
                    </div>
                    <div className="mt-3 h-2.5 rounded-full bg-[#111827]">
                      <div
                        className="h-2.5 rounded-full bg-indigo-500 shadow-lg shadow-black/20"
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="mt-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
              Quick Actions
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">Keep the momentum going</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {dashboardData.quickActions.map((action) => (
                <QuickActionCard key={action.title} {...action} />
              ))}
            </div>
          </section>

          <section className="mt-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
              Recommended Practice
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">Focus areas for your next round</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {practiceRecommendations.map((title, index) => {
                const icons = [FiCode, FiLayers, FiBookOpen, FiMessageCircle]
                const Icon = icons[index] || FiCode
                return (
                <article
                  key={title}
                  className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-5 shadow-xl shadow-black/15 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-indigo-400/35"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-200 ring-1 ring-indigo-400/20">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">Recommended from your backend analytics.</p>
                </article>
              )})}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
