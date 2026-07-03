import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiClock,
  FiCode,
  FiCpu,
  FiDatabase,
  FiDownload,
  FiMessageCircle,
  FiRefreshCw,
  FiShield,
  FiTarget,
  FiTool,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from 'react-icons/fi'
import FeedbackSection from '../components/feedback/FeedbackSection'
import PerformanceChart from '../components/feedback/PerformanceChart'
import RecommendationCard from '../components/feedback/RecommendationCard'
import ScoreCard from '../components/feedback/ScoreCard'
import SkillAnalysisCard from '../components/feedback/SkillAnalysisCard'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import { useInterview } from '../hooks/useInterview'
import { useToast } from '../hooks/useToast'

const feedbackData = {
  summary: {
    role: 'Frontend Developer',
    type: 'Technical',
    date: 'June 12, 2026',
    duration: '20 Minutes',
    attempted: '5 / 5',
  },
  overallScore: 82,
  performanceLabel: 'Good',
  scores: [
    { title: 'Technical Knowledge', score: 84, helper: 'Strong fundamentals', icon: FiCpu },
    { title: 'Communication', score: 78, helper: 'Clear but can be sharper', icon: FiMessageCircle },
    { title: 'Problem Solving', score: 86, helper: 'Good structured thinking', icon: FiTool },
    { title: 'Confidence', score: 80, helper: 'Steady delivery', icon: FiTrendingUp },
    { title: 'Time Management', score: 76, helper: 'Trim longer answers', icon: FiClock },
  ],
  strengths: [
    'Strong React fundamentals',
    'Good problem-solving approach',
    'Clear explanations',
  ],
  weaknesses: [
    'Improve optimization concepts',
    'Improve database knowledge',
  ],
  skills: [
    { skill: 'React', score: 88, suggestion: 'Review rendering behavior, hooks, and memoization patterns.' },
    { skill: 'JavaScript', score: 82, suggestion: 'Practice closures, async flow, and event loop explanations.' },
    { skill: 'MongoDB', score: 68, suggestion: 'Strengthen indexing, schema design, and aggregation basics.' },
    { skill: 'System Design', score: 74, suggestion: 'Work on scalability tradeoffs and high-level architecture.' },
  ],
  recommendations: [
    { title: 'Practice DSA', description: 'Solve timed problems focused on arrays, maps, trees, and complexity.', icon: FiCode },
    { title: 'Learn System Design', description: 'Practice explaining services, data flow, caching, and scaling.', icon: FiBookOpen },
    { title: 'Improve SQL Queries', description: 'Review joins, grouping, indexing, and query optimization.', icon: FiDatabase },
    { title: 'Mock HR Interviews', description: 'Prepare concise stories for ownership, conflict, and impact.', icon: FiUsers },
  ],
  transcript: [
    {
      question: 'Explain Virtual DOM.',
      answer:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer facilisis, sem at posuere luctus, urna nibh cursus augue, vitae gravida mi justo non erat.',
    },
    {
      question: 'What is JWT?',
      answer:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin vitae nibh sed lectus commodo luctus et id magna.',
    },
  ],
  comparisons: [
    { label: 'Your Score', value: '82%', delta: '+8% vs last round' },
    { label: 'Peer Average', value: '74%', delta: 'Above average' },
    { label: 'Best Section', value: 'React', delta: '88%' },
  ],
  badges: [
    { label: 'Top Performer', icon: FiAward },
    { label: 'Consistent Learner', icon: FiCheckCircle },
    { label: 'Fast Thinker', icon: FiZap },
  ],
}

export default function Feedback() {
  const [searchParams] = useSearchParams()
  const toast = useToast()
  const { interviewId: contextInterviewId, loadReport } = useInterview()
  const [isLoading, setIsLoading] = useState(false)
  const [remoteData, setRemoteData] = useState(null)
  const activeInterviewId = searchParams.get('interviewId') || contextInterviewId

  useEffect(() => {
    async function fetchReport() {
      if (!activeInterviewId) return

      setIsLoading(true)
      try {
        const data = await loadReport(activeInterviewId)
        setRemoteData(data)
      } catch (error) {
        toast.error(error.message || 'Unable to load feedback.')
      } finally {
        setIsLoading(false)
      }
    }

    fetchReport()
  }, [activeInterviewId, loadReport, toast])

  const pageData = useMemo(() => {
    if (!remoteData) return feedbackData

    const report = remoteData.report || {}
    const interview = remoteData.interview || {}
    const evaluations = remoteData.evaluations || []

    return {
      ...feedbackData,
      summary: {
        role: interview.jobRole || 'Interview',
        type: interview.interviewType || 'Technical',
        date: interview.createdAt ? new Date(interview.createdAt).toLocaleDateString() : 'Recently',
        duration: 'Completed',
        attempted: `${report.questionsAnswered || evaluations.length} / ${interview.questions?.length || evaluations.length}`,
      },
      overallScore: report.overallScore || 0,
      performanceLabel: getPerformanceLabel(report.overallScore || 0),
      scores: [
        { title: 'Technical Knowledge', score: report.technicalScore || 0, helper: 'Backend evaluation', icon: FiCpu },
        { title: 'Communication', score: report.communicationScore || 0, helper: 'Backend evaluation', icon: FiMessageCircle },
        { title: 'Problem Solving', score: report.overallScore || 0, helper: 'Backend evaluation', icon: FiTool },
        { title: 'Confidence', score: report.confidenceScore || 0, helper: 'Backend evaluation', icon: FiTrendingUp },
        { title: 'Time Management', score: report.overallScore || 0, helper: 'Derived score', icon: FiClock },
      ],
      strengths: report.overallStrengths?.length ? report.overallStrengths : ['No strengths recorded yet.'],
      weaknesses: report.overallWeaknesses?.length ? report.overallWeaknesses : ['No weaknesses recorded yet.'],
      recommendations: (report.recommendations?.length ? report.recommendations : ['Practice another interview']).map((item) => ({
        title: item,
        description: 'Recommended from your completed interview report.',
        icon: FiBookOpen,
      })),
      skills: buildSkillAnalysis(evaluations, report),
      transcript: evaluations.length
        ? evaluations.map((evaluation) => ({
            question: evaluation.question,
            answer: evaluation.answer,
          }))
        : [{ question: 'No submitted answers yet.', answer: 'Complete an interview to see transcript details.' }],
      badges: buildReportBadges(report, evaluations),
      comparisons: [
        { label: 'Your Score', value: `${report.overallScore || 0}%`, delta: 'Latest interview' },
        { label: 'Technical', value: `${report.technicalScore || 0}%`, delta: 'Section score' },
        { label: 'Confidence', value: `${report.confidenceScore || 0}%`, delta: 'Section score' },
      ],
    }
  }, [remoteData])

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <Navbar />

      <main className="relative overflow-hidden">

        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
          <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
              AI Feedback & Analytics
            </p>
            <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
              <div>
                <h1 className="text-3xl font-bold text-white md:text-5xl">
                  {pageData.summary.role}
                </h1>
                <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-400 md:text-base">
                  Review your interview score, AI feedback, transcript highlights,
                  and recommended next practice areas.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['Interview Type', pageData.summary.type],
                  ['Date', pageData.summary.date],
                  ['Duration', pageData.summary.duration],
                  ['Questions Attempted', pageData.summary.attempted],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      {label}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <ScoreCard
              title="Overall Score"
              score={pageData.overallScore}
              helper={isLoading ? 'Loading...' : pageData.performanceLabel}
              icon={FiTarget}
              large
            />
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {pageData.scores.map((score) => (
                <ScoreCard key={score.title} {...score} />
              ))}
            </div>
          </section>

          <div className="mt-8">
            <PerformanceChart metrics={pageData.scores} comparisons={pageData.comparisons} />
          </div>

          <section className="mt-8 grid gap-6 lg:grid-cols-2">
            <FeedbackSection
              title="Strengths"
              icon={FiCheckCircle}
              items={pageData.strengths}
              tone="emerald"
            />
            <FeedbackSection
              title="Weaknesses"
              icon={FiShield}
              items={pageData.weaknesses}
              tone="rose"
            />
          </section>

          <section className="mt-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
              Skill Analysis
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">Where your answers stood out</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {pageData.skills.map((skill) => (
                <SkillAnalysisCard key={skill.skill} {...skill} />
              ))}
            </div>
          </section>

          <section className="mt-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
              AI Recommendations
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">Next practice plan</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {pageData.recommendations.map((item) => (
                <RecommendationCard key={item.title} {...item} />
              ))}
            </div>
          </section>

          <section className="mt-10 grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-xl shadow-black/15 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
                Transcript Preview
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">Interview highlights</h2>
              <div className="mt-6 space-y-4">
                {pageData.transcript.map((item) => (
                  <article key={item.question} className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-5">
                    <p className="text-sm font-semibold text-indigo-200">Question:</p>
                    <p className="mt-2 text-white">{item.question}</p>
                    <p className="mt-4 text-sm font-semibold text-indigo-200">Answer:</p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{item.answer}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-xl shadow-black/15 backdrop-blur">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
                  Achievements
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white">Badges unlocked</h2>
                <div className="mt-5 space-y-3">
                  {pageData.badges.map((badge) => (
                    <div key={badge.label} className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-400/10 text-amber-200 ring-1 ring-amber-300/20">
                        <badge.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-semibold text-white">{badge.label}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-xl shadow-black/15 backdrop-blur">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
                  Actions
                </p>
                <div className="mt-5 grid gap-3">
                  <button
                    type="button"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-indigo-600"
                  >
                    <FiDownload className="h-4 w-4" aria-hidden="true" />
                    Download Report
                  </button>
                  <Link
                    to="/interview-setup"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-indigo-400/50 hover:bg-white/10"
                  >
                    <FiRefreshCw className="h-4 w-4" aria-hidden="true" />
                    Retake Interview
                  </Link>
                  <Link
                    to="/dashboard"
                    className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0F172A]/60 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-indigo-400/50 hover:bg-white/10"
                  >
                    Back To Dashboard
                  </Link>
                </div>
              </section>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function buildSkillAnalysis(evaluations, report) {
  const skillKeywords = ['React', 'JavaScript', 'MongoDB', 'System Design', 'Node.js', 'SQL', 'DSA']
  const grouped = new Map()

  evaluations.forEach((evaluation) => {
    const text = `${evaluation.question || ''} ${evaluation.answer || ''}`.toLowerCase()
    const matchedSkill = skillKeywords.find((skill) => text.includes(skill.toLowerCase())) || evaluation.category || 'General'
    const current = grouped.get(matchedSkill) || { total: 0, count: 0, suggestions: [] }

    current.total += Number(evaluation.score || report.overallScore || 0)
    current.count += 1
    if (evaluation.suggestions?.[0]) current.suggestions.push(evaluation.suggestions[0])
    grouped.set(matchedSkill, current)
  })

  if (!grouped.size) {
    return [
      {
        skill: 'Overall Interview',
        score: report.overallScore || 0,
        suggestion: report.recommendations?.[0] || 'Complete more answers to unlock detailed skill analysis.',
      },
    ]
  }

  return Array.from(grouped, ([skill, value]) => ({
    skill,
    score: Math.round(value.total / value.count),
    suggestion: value.suggestions[0] || report.recommendations?.[0] || 'Keep practicing this area in future interviews.',
  }))
}

function buildReportBadges(report, evaluations) {
  const score = report.overallScore || 0
  const badges = []

  if (score >= 85) badges.push({ label: 'Top Performer', icon: FiAward })
  if (evaluations.length >= 3) badges.push({ label: 'Consistent Learner', icon: FiCheckCircle })
  if (score >= 75) badges.push({ label: 'Fast Thinker', icon: FiZap })

  return badges.length ? badges : [{ label: 'First Report', icon: FiAward }]
}

function getPerformanceLabel(score) {
  if (score >= 90) return 'Excellent'
  if (score >= 75) return 'Good'
  if (score >= 60) return 'Average'
  return 'Needs Improvement'
}

