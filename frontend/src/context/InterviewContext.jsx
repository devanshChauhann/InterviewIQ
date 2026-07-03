import { useCallback, useMemo, useState } from 'react'
import { InterviewContext } from '../hooks/useInterview'
import evaluationService from '../services/evaluationService'
import interviewService from '../services/interviewService'

const initialInterview = {
  interviewId: null,
  selectedRole: '',
  experienceLevel: '',
  interviewType: '',
  difficulty: '',
  skills: [],
  resumeId: null,
  resume: '',
  questions: [],
  answers: {},
  evaluations: {},
  report: null,
  score: null,
  isInterviewActive: false,
}

function InterviewProvider({ children }) {
  const [interview, setInterview] = useState(initialInterview)

  const startInterview = useCallback(async (setup = {}) => {
    const data = await interviewService.createInterview({
      jobRole: setup.selectedRole,
      experienceLevel: setup.experienceLevel,
      interviewType: setup.interviewType,
      difficulty: setup.difficulty,
      questionCount: setup.questionCount,
      resumeId: setup.resumeId,
    })
    const interviewData = data.interview

    setInterview((current) => ({
      ...current,
      interviewId: interviewData._id,
      selectedRole: interviewData.jobRole,
      experienceLevel: interviewData.experienceLevel,
      interviewType: interviewData.interviewType,
      difficulty: interviewData.difficulty,
      skills: setup.skills ?? current.skills,
      resumeId: interviewData.resumeId,
      resume: setup.resume ?? current.resume,
      questions: interviewData.questions.map((question) => ({
        id: question.id,
        category: question.category,
        text: question.question,
      })),
      answers: {},
      evaluations: {},
      report: null,
      score: null,
      isInterviewActive: true,
    }))

    return interviewData
  }, [])

  const saveAnswer = useCallback((questionId, answer) => {
    setInterview((current) => ({
      ...current,
      answers: {
        ...current.answers,
        [questionId]: answer,
      },
    }))
  }, [])

  const submitAnswer = useCallback(
    async ({ questionId, question, answer }) => {
      const data = await evaluationService.submitAnswer({
        interviewId: interview.interviewId,
        questionId,
        question,
        answer,
      })

      setInterview((current) => ({
        ...current,
        evaluations: {
          ...current.evaluations,
          [questionId]: data.evaluation,
        },
      }))

      return data.evaluation
    },
    [interview.interviewId],
  )

  const endInterview = useCallback(async () => {
    if (!interview.interviewId) return null

    const data = await evaluationService.completeInterview(interview.interviewId)
    setInterview((current) => ({
      ...current,
      score: data.report?.overallScore ?? current.score,
      report: data.report,
      isInterviewActive: false,
    }))

    return data
  }, [interview.interviewId])

  const loadReport = useCallback(async (interviewId) => {
    const data = await evaluationService.getReport(interviewId)
    setInterview((current) => ({
      ...current,
      interviewId,
      report: data.report,
      evaluations: Object.fromEntries((data.evaluations || []).map((item) => [item.questionId, item])),
      score: data.report?.overallScore ?? current.score,
    }))

    return data
  }, [])

  const resetInterview = useCallback(() => {
    setInterview(initialInterview)
  }, [])

  const value = useMemo(
    () => ({
      ...interview,
      startInterview,
      saveAnswer,
      submitAnswer,
      endInterview,
      loadReport,
      resetInterview,
    }),
    [interview, startInterview, saveAnswer, submitAnswer, endInterview, loadReport, resetInterview],
  )

  return <InterviewContext.Provider value={value}>{children}</InterviewContext.Provider>
}

export default InterviewProvider
