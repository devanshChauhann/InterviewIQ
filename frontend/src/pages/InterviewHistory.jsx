import { useEffect, useMemo, useState } from 'react'
import {
  FiAward,
  FiBarChart2,
  FiBriefcase,
  FiCalendar,
  FiTarget,
  FiTrendingUp,
} from 'react-icons/fi'
import Footer from '../components/Footer'
import HistoryCard from '../components/history/HistoryCard'
import HistoryFilters from '../components/history/HistoryFilters'
import HistoryStats from '../components/history/HistoryStats'
import InterviewDetailsModal from '../components/history/InterviewDetailsModal'
import Navbar from '../components/Navbar'
import { useToast } from '../hooks/useToast'
import analyticsService from '../services/analyticsService'
import interviewService from '../services/interviewService'

const fallbackInterviews = [
  {
    id: 1,
    role: 'Frontend Developer',
    type: 'Technical',
    date: '2026-06-15',
    dateLabel: '15 Jun 2026',
    score: 86,
    duration: '25 min',
    difficulty: 'Medium',
    status: 'Completed',
    questionsAttempted: '10 / 10',
    category: 'React',
    strengths: ['Strong component reasoning', 'Clear examples from projects'],
    weaknesses: ['Could explain optimization tradeoffs better'],
    feedbackSnapshot: 'You gave structured answers and handled React fundamentals well. Add more depth around performance and testing decisions.',
  },
  {
    id: 2,
    role: 'Backend Developer',
    type: 'Technical',
    date: '2026-06-11',
    dateLabel: '11 Jun 2026',
    score: 78,
    duration: '20 min',
    difficulty: 'Hard',
    status: 'Completed',
    questionsAttempted: '8 / 10',
    category: 'Node.js',
    strengths: ['Good API design approach', 'Understood authentication flow'],
    weaknesses: ['Database indexing explanation needs work'],
    feedbackSnapshot: 'Your backend answers were practical. Improve database performance concepts and add more precise scaling examples.',
  },
  {
    id: 3,
    role: 'Full Stack Developer',
    type: 'Mixed',
    date: '2026-06-08',
    dateLabel: '8 Jun 2026',
    score: 91,
    duration: '30 min',
    difficulty: 'Medium',
    status: 'Completed',
    questionsAttempted: '12 / 12',
    category: 'System Design',
    strengths: ['Balanced frontend and backend coverage', 'Confident architecture discussion'],
    weaknesses: ['Could quantify tradeoffs more clearly'],
    feedbackSnapshot: 'Excellent full-stack performance with strong flow from requirements to design. Continue practicing metrics and capacity estimates.',
  },
  {
    id: 4,
    role: 'Data Analyst',
    type: 'Behavioral',
    date: '2026-05-25',
    dateLabel: '25 May 2026',
    score: 72,
    duration: '18 min',
    difficulty: 'Easy',
    status: 'Completed',
    questionsAttempted: '7 / 8',
    category: 'Communication',
    strengths: ['Good storytelling structure'],
    weaknesses: ['Needs stronger metrics and SQL depth'],
    feedbackSnapshot: 'Your communication was steady. Add measurable impact and prepare sharper SQL examples for analyst rounds.',
  },
  {
    id: 5,
    role: 'Machine Learning Engineer',
    type: 'Technical',
    date: '2026-05-18',
    dateLabel: '18 May 2026',
    score: 68,
    duration: '22 min',
    difficulty: 'Hard',
    status: 'Review',
    questionsAttempted: '6 / 10',
    category: 'ML Basics',
    strengths: ['Understood model evaluation basics'],
    weaknesses: ['Needs stronger feature engineering examples'],
    feedbackSnapshot: 'You have a good foundation. Practice model selection, feature pipelines, and explaining business impact.',
  },
  {
    id: 6,
    role: 'React Engineer',
    type: 'HR',
    date: '2026-06-02',
    dateLabel: '2 Jun 2026',
    score: 83,
    duration: '15 min',
    difficulty: 'Easy',
    status: 'Completed',
    questionsAttempted: '6 / 6',
    category: 'HR',
    strengths: ['Confident delivery', 'Good ownership examples'],
    weaknesses: ['Can make answers more concise'],
    feedbackSnapshot: 'Strong HR round with confident examples. Tighten answer length and lead with the result sooner.',
  },
]

const initialFilters = {
  search: '',
  date: 'All',
  scoreRange: 'All',
  type: 'All',
  difficulty: 'All',
  sort: 'Latest',
}

const itemsPerPage = 3

function InterviewHistory() {
  const toast = useToast()
  const [interviews, setInterviews] = useState([])
  const [overview, setOverview] = useState(null)
  const [monthly, setMonthly] = useState(null)
  const [filters, setFilters] = useState(initialFilters)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedInterview, setSelectedInterview] = useState(null)

  useEffect(() => {
    async function loadHistory() {
      try {
        const [historyData, overviewData, monthlyData] = await Promise.all([
          interviewService.getInterviewHistory(),
          analyticsService.getOverview(),
          analyticsService.getMonthly(),
        ])
        const mapped = (historyData.interviews || []).map((interview) => ({
          id: interview._id,
          role: interview.jobRole,
          type: interview.interviewType,
          date: interview.createdAt?.slice(0, 10) || '',
          dateLabel: interview.createdAt ? new Date(interview.createdAt).toLocaleDateString() : 'Recently',
          score: interview.finalReport?.overallScore || 0,
          duration: `${interview.finalReport?.questionsAnswered || interview.questions?.length || 0} questions`,
          difficulty: interview.difficulty,
          status: interview.status,
          questionsAttempted: `${interview.finalReport?.questionsAnswered || 0} / ${interview.questions?.length || 0}`,
          category: interview.interviewType,
          strengths: interview.finalReport?.overallStrengths || [],
          weaknesses: interview.finalReport?.overallWeaknesses || [],
          feedbackSnapshot: interview.finalReport?.recommendations?.join(' ') || 'No feedback report yet.',
        }))
        setInterviews(mapped)
        setOverview(overviewData.analytics)
        setMonthly(monthlyData.monthly)
      } catch (error) {
        toast.error(error.message || 'Unable to load interview history.')
        setInterviews(fallbackInterviews)
      }
    }

    loadHistory()
  }, [toast])

  const typeOptions = useMemo(() => [...new Set(interviews.map((item) => item.type))], [interviews])
  const difficultyOptions = useMemo(() => [...new Set(interviews.map((item) => item.difficulty))], [interviews])

  const stats = useMemo(() => {
    const total = overview?.totalInterviews ?? interviews.length
    const scores = interviews.map((item) => item.score)
    const average = overview?.averageScore ?? (scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : 0)
    const best = overview?.bestScore ?? (scores.length ? Math.max(...scores) : 0)
    const thisMonth = monthly?.interviewsCompletedThisMonth ?? interviews.filter((item) => item.date.startsWith('2026-06')).length

    return [
      { label: 'Total Interviews', value: total, helper: 'All recorded sessions', icon: FiBriefcase },
      { label: 'Average Score', value: `${average}%`, helper: 'Across completed practice', icon: FiBarChart2 },
      { label: 'Best Score', value: `${best}%`, helper: 'Highest mock interview result', icon: FiAward },
      { label: 'Interviews This Month', value: thisMonth, helper: 'Sessions in June 2026', icon: FiCalendar },
    ]
  }, [interviews, monthly, overview])

  const filteredInterviews = useMemo(() => {
    const search = filters.search.trim().toLowerCase()

    return interviews
      .filter((interview) => {
        const matchesSearch =
          !search ||
          interview.role.toLowerCase().includes(search) ||
          interview.type.toLowerCase().includes(search)
        const matchesDate =
          filters.date === 'All' ||
          (filters.date === 'This Month' && interview.date.startsWith('2026-06')) ||
          (filters.date === 'Last Month' && interview.date.startsWith('2026-05'))
        const matchesType = filters.type === 'All' || interview.type === filters.type
        const matchesDifficulty =
          filters.difficulty === 'All' || interview.difficulty === filters.difficulty
        const matchesScore =
          filters.scoreRange === 'All' ||
          (filters.scoreRange === '90+' && interview.score >= 90) ||
          (filters.scoreRange === '80-89' && interview.score >= 80 && interview.score <= 89) ||
          (filters.scoreRange === '70-79' && interview.score >= 70 && interview.score <= 79) ||
          (filters.scoreRange === 'Below 70' && interview.score < 70)

        return matchesSearch && matchesDate && matchesType && matchesDifficulty && matchesScore
      })
      .sort((a, b) => {
        if (filters.sort === 'Highest Score') return b.score - a.score
        if (filters.sort === 'Lowest Score') return a.score - b.score
        return new Date(b.date) - new Date(a.date)
      })
  }, [filters, interviews])

  const totalPages = Math.max(1, Math.ceil(filteredInterviews.length / itemsPerPage))
  const paginatedInterviews = filteredInterviews.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  )

  const practicedRole = useMemo(() => {
    const counts = interviews.reduce((result, interview) => {
      result[interview.role] = (result[interview.role] || 0) + 1
      return result
    }, {})

    return monthly?.mostPracticedRole || Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'None'
  }, [interviews, monthly])

  const bestCategory = useMemo(
    () => [...interviews].sort((a, b) => b.score - a.score)[0]?.category || 'None',
    [interviews],
  )

  const updateFilter = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value }))
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <Navbar />

      <main className="relative overflow-hidden">

        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
          <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
              Interview History
            </p>
            <h1 className="mt-3 text-3xl font-bold text-white md:text-5xl">
              Review every practice session
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-400 md:text-base">
              Search, filter, and compare your AI mock interviews to understand progress and plan your next practice round.
            </p>
          </section>

          <div className="mt-8">
            <HistoryStats stats={stats} />
          </div>

          <div className="mt-8">
            <HistoryFilters
              filters={filters}
              onChange={updateFilter}
              typeOptions={typeOptions}
              difficultyOptions={difficultyOptions}
            />
          </div>

          <section className="mt-8 grid gap-8 xl:grid-cols-[1fr_22rem]">
            <div>
              <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
                    History List
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    {filteredInterviews.length} interview{filteredInterviews.length === 1 ? '' : 's'} found
                  </h2>
                </div>
                <p className="text-sm text-slate-500">
                  Page {currentPage} of {totalPages}
                </p>
              </div>

              {paginatedInterviews.length > 0 ? (
                <div className="space-y-5">
                  {paginatedInterviews.map((interview) => (
                    <HistoryCard
                      key={interview.id}
                      interview={interview}
                      onViewDetails={setSelectedInterview}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-10 text-center shadow-xl shadow-black/15 backdrop-blur">
                  <p className="text-xl font-semibold text-white">No interviews found.</p>
                  <p className="mt-3 text-sm text-slate-400">Try changing your search or filters.</p>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  className="min-h-11 rounded-lg border border-white/[0.06] bg-white/5 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-45"
                  onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  className="min-h-11 rounded-lg bg-indigo-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-45"
                  onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
                >
                  Next
                </button>
              </div>
            </div>

            <aside className="space-y-5">
              <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-xl shadow-black/15 backdrop-blur xl:sticky xl:top-24">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
                  Statistics
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white">Practice insights</h2>
                <div className="mt-5 space-y-4">
                  <InsightCard icon={FiBriefcase} label="Most Practiced Role" value={practicedRole} />
                  <InsightCard icon={FiTarget} label="Best Category" value={bestCategory} />
                  <InsightCard icon={FiTrendingUp} label="Improvement Trend" value="+11% over 30 days" />
                </div>
              </section>
            </aside>
          </section>
        </div>
      </main>

      <InterviewDetailsModal
        interview={selectedInterview}
        onClose={() => setSelectedInterview(null)}
      />

      <Footer />
    </div>
  )
}

function InsightCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-200 ring-1 ring-white/10">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</p>
          <p className="mt-1 text-sm font-semibold text-white">{value}</p>
        </div>
      </div>
    </div>
  )
}

export default InterviewHistory
