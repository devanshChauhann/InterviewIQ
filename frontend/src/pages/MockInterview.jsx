import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiAlertTriangle, FiBriefcase, FiLayers, FiTarget } from 'react-icons/fi'
import AnswerInput from '../components/mockInterview/AnswerInput'
import InterviewControls from '../components/mockInterview/InterviewControls'
import InterviewTimer from '../components/mockInterview/InterviewTimer'
import ProgressTracker from '../components/mockInterview/ProgressTracker'
import QuestionCard from '../components/mockInterview/QuestionCard'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import { useInterview } from '../hooks/useInterview'
import { useToast } from '../hooks/useToast'

const durationMinutes = 20

export default function MockInterview() {
  const navigate = useNavigate()
  const toast = useToast()
  const {
    interviewId,
    selectedRole,
    interviewType,
    difficulty,
    questions,
    answers,
    saveAnswer,
    submitAnswer,
    endInterview,
  } = useInterview()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [skipped, setSkipped] = useState([])
  const [remainingSeconds, setRemainingSeconds] = useState(durationMinutes * 60)
  const [isSaved, setIsSaved] = useState(false)
  const [showEndModal, setShowEndModal] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentQuestion = questions[currentIndex]
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] || '' : ''
  const progress = questions.length ? Math.round(((currentIndex + 1) / questions.length) * 100) : 0

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingSeconds((seconds) => Math.max(seconds - 1, 0))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!currentAnswer) {
      return undefined
    }

    const saveTimer = window.setTimeout(() => setIsSaved(true), 600)
    return () => window.clearTimeout(saveTimer)
  }, [currentAnswer])

  const answeredQuestionIds = useMemo(
    () =>
      questions
        .filter((question) => answers[question.id]?.trim())
        .map((question) => question.id),
    [answers, questions],
  )

  const updateAnswer = (value) => {
    if (!currentQuestion) return
    setIsSaved(false)
    saveAnswer(currentQuestion.id, value)

    if (value.trim()) {
      setSkipped((current) => current.filter((id) => id !== currentQuestion.id))
    }
  }

  const goNext = () => {
    setCurrentIndex((index) => Math.min(index + 1, questions.length - 1))
  }

  const submitCurrentAnswer = async () => {
    if (!currentQuestion || !currentAnswer.trim()) return

    setIsSubmitting(true)
    try {
      await submitAnswer({
        questionId: currentQuestion.id,
        question: currentQuestion.text,
        answer: currentAnswer,
      })
      toast.success('Answer evaluated.')
    } catch (error) {
      toast.error(error.message || 'Answer evaluation failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleNext = async () => {
    await submitCurrentAnswer()
    goNext()
  }

  const goPrevious = () => {
    setCurrentIndex((index) => Math.max(index - 1, 0))
  }

  const skipQuestion = () => {
    if (!currentQuestion) return
    if (!currentAnswer.trim()) {
      setSkipped((current) =>
        current.includes(currentQuestion.id) ? current : [...current, currentQuestion.id],
      )
    }
    goNext()
  }

  const handleCompleteInterview = async () => {
    await submitCurrentAnswer()
    try {
      await endInterview()
      toast.success('Interview completed.')
      navigate(`/feedback?interviewId=${interviewId}`)
    } catch (error) {
      toast.error(error.message || 'Failed to complete interview.')
    }
  }

  const getNavigatorState = (question, index) => {
    if (index === currentIndex) return 'Current'
    if (answeredQuestionIds.includes(question.id)) return 'Answered'
    if (skipped.includes(question.id)) return 'Skipped'
    return 'Unanswered'
  }

  if (!questions.length) {
    return (
      <div className="min-h-screen bg-[#0F172A] text-white">
        <Navbar />
        <main className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h1 className="text-3xl font-bold">No active interview</h1>
          <p className="mt-3 text-slate-400">Generate an interview from the setup page first.</p>
          <Link to="/interview-setup" className="mt-8 inline-flex rounded-lg bg-indigo-500 px-5 py-3 text-sm font-semibold">
            Go to Setup
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <Navbar />

      <main className="relative overflow-hidden">

        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
          <header className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
                  Mock Interview
                </p>
                <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                  {selectedRole}
                </h1>
                <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-300">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-white/[0.06] bg-[#0F172A]/60 px-3 py-2">
                    <FiBriefcase className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                    {interviewType}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-lg border border-white/[0.06] bg-[#0F172A]/60 px-3 py-2">
                    <FiTarget className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                    {difficulty}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-lg border border-white/[0.06] bg-[#0F172A]/60 px-3 py-2">
                    <FiLayers className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                    {questions.length} questions
                  </span>
                </div>
              </div>
              <div>
                <p className="mb-2 text-right text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Remaining Time
                </p>
                <InterviewTimer remainingSeconds={remainingSeconds} />
              </div>
            </div>
          </header>

          <div className="mt-8 grid gap-8 xl:grid-cols-[1fr_20rem]">
            <div className="space-y-6">
              <ProgressTracker
                current={currentIndex + 1}
                total={questions.length}
                progress={progress}
              />
              <QuestionCard question={currentQuestion} index={currentIndex} />
              <AnswerInput value={currentAnswer} onChange={updateAnswer} saved={isSaved && Boolean(currentAnswer)} />
              <InterviewControls
                isFirst={currentIndex === 0}
                isLast={currentIndex === questions.length - 1}
                onPrevious={goPrevious}
                onNext={handleNext}
                onSkip={skipQuestion}
                onEnd={() => setShowEndModal(true)}
              />
              {isSubmitting && <p className="text-sm text-indigo-300">Evaluating answer...</p>}
            </div>

            <aside className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-5 shadow-xl shadow-black/15 backdrop-blur-xl xl:sticky xl:top-24 xl:self-start">
              <h2 className="text-lg font-semibold text-white">Question Navigator</h2>
              <p className="mt-2 text-sm text-slate-400">Track answered, skipped, and current items.</p>

              <div className="mt-5 grid grid-cols-5 gap-3 xl:grid-cols-2">
                {questions.map((question, index) => {
                  const state = getNavigatorState(question, index)
                  const stateClasses = {
                    Current: 'border-indigo-400/60 bg-indigo-500/15 text-indigo-100',
                    Answered: 'border-emerald-300/40 bg-emerald-400/15 text-emerald-200',
                    Skipped: 'border-amber-300/40 bg-amber-400/15 text-amber-200',
                    Unanswered: 'border-white/[0.06] bg-[#0F172A]/60 text-slate-400',
                  }

                  return (
                    <button
                      key={question.id}
                      type="button"
                      className={`min-h-12 rounded-lg border text-sm font-semibold transition hover:-translate-y-0.5 ${stateClasses[state]}`}
                      title={state}
                      onClick={() => setCurrentIndex(index)}
                    >
                      Q{question.id}
                    </button>
                  )
                })}
              </div>

              <div className="mt-6 space-y-2 text-xs text-slate-400">
                {['Current', 'Answered', 'Skipped', 'Unanswered'].map((label) => (
                  <div key={label} className="flex items-center gap-2">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        label === 'Current'
                          ? 'bg-indigo-400'
                          : label === 'Answered'
                            ? 'bg-emerald-300'
                            : label === 'Skipped'
                              ? 'bg-amber-300'
                              : 'bg-slate-500'
                      }`}
                    />
                    {label}
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </main>

      {showEndModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F172A]/80 px-6 backdrop-blur-sm">
          <section className="w-full max-w-md rounded-lg border border-white/[0.06] bg-[#0F172A] p-6 shadow-2xl shadow-black/40">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-rose-400/10 text-rose-200 ring-1 ring-rose-300/20">
              <FiAlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-white">End interview?</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Are you sure you want to end the interview? You can continue practicing or move to feedback.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                className="min-h-11 rounded-lg border border-white/[0.06] bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                onClick={() => setShowEndModal(false)}
              >
                Continue Interview
              </button>
              <Link
                to="#"
                onClick={(event) => {
                  event.preventDefault()
                  handleCompleteInterview()
                }}
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600"
              >
                End & View Feedback
              </Link>
            </div>
          </section>
        </div>
      )}

      <Footer />
    </div>
  )
}
