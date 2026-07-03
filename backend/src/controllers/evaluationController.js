import Evaluation from '../models/Evaluation.js'
import Interview from '../models/Interview.js'
import { evaluateAnswer, generateFinalReport } from '../services/aiEvaluationService.js'

export async function submitAnswer(request, response, next) {
  try {
    const { interviewId, questionId, question, answer } = request.body

    if (!interviewId || !questionId || !question || !answer) {
      return response.status(422).json({
        success: false,
        message: 'interviewId, questionId, question, and answer are required.',
      })
    }

    const interview = await Interview.findOne({
      _id: interviewId,
      userId: request.user._id,
    })

    if (!interview) {
      return response.status(404).json({
        success: false,
        message: 'Interview not found.',
      })
    }

    const aiEvaluation = await evaluateAnswer({ question, answer, interview })
    const evaluation = await Evaluation.findOneAndUpdate(
      {
        userId: request.user._id,
        interviewId: interview._id,
        questionId,
      },
      {
        userId: request.user._id,
        interviewId: interview._id,
        questionId,
        question,
        answer,
        ...aiEvaluation,
      },
      {
        upsert: true,
        returnDocument: 'after',
        runValidators: true,
      },
    )

    if (interview.status === 'pending') {
      interview.status = 'in_progress'
      await interview.save()
    }

    response.status(201).json({
      success: true,
      evaluation,
    })
  } catch (error) {
    next(error)
  }
}

export async function completeInterview(request, response, next) {
  try {
    const { interviewId } = request.body

    if (!interviewId) {
      return response.status(422).json({
        success: false,
        message: 'interviewId is required.',
      })
    }

    const interview = await Interview.findOne({
      _id: interviewId,
      userId: request.user._id,
    })

    if (!interview) {
      return response.status(404).json({
        success: false,
        message: 'Interview not found.',
      })
    }

    const evaluations = await Evaluation.find({
      interviewId: interview._id,
      userId: request.user._id,
    }).sort({ questionId: 1 })
    const report = generateFinalReport(evaluations)

    interview.status = 'completed'
    interview.finalReport = report
    await interview.save()

    response.status(200).json({
      success: true,
      report,
      interview,
    })
  } catch (error) {
    next(error)
  }
}

export async function getInterviewReport(request, response, next) {
  try {
    const interview = await Interview.findOne({
      _id: request.params.interviewId,
      userId: request.user._id,
    })

    if (!interview) {
      return response.status(404).json({
        success: false,
        message: 'Interview not found.',
      })
    }

    const evaluations = await Evaluation.find({
      interviewId: interview._id,
      userId: request.user._id,
    }).sort({ questionId: 1 })

    response.status(200).json({
      success: true,
      report: interview.finalReport || generateFinalReport(evaluations),
      evaluations,
      interview,
    })
  } catch (error) {
    next(error)
  }
}
