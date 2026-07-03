import Interview from '../models/Interview.js'
import Resume from '../models/Resume.js'
import { generateInterviewQuestions } from '../services/aiQuestionService.js'

export async function createInterview(request, response, next) {
  try {
    const {
      jobRole,
      experienceLevel,
      interviewType,
      difficulty,
      questionCount = 10,
      resumeId,
    } = request.body

    if (!jobRole || !experienceLevel || !interviewType || !difficulty || !resumeId) {
      return response.status(422).json({
        success: false,
        message: 'jobRole, experienceLevel, interviewType, difficulty, and resumeId are required.',
      })
    }

    const normalizedQuestionCount = Math.min(Math.max(Number(questionCount) || 10, 1), 20)
    const resume = await Resume.findOne({
      _id: resumeId,
      userId: request.user._id,
    })

    if (!resume) {
      return response.status(404).json({
        success: false,
        message: 'Resume not found.',
      })
    }

    const questions = await generateInterviewQuestions({
      jobRole,
      experienceLevel,
      interviewType,
      difficulty,
      questionCount: normalizedQuestionCount,
      resumeSkills: resume.extractedSkills,
      resumeText: resume.extractedText,
    })

    const interview = await Interview.create({
      userId: request.user._id,
      resumeId: resume._id,
      jobRole,
      experienceLevel,
      interviewType,
      difficulty,
      questions,
      status: 'pending',
    })

    response.status(201).json({
      success: true,
      interview,
    })
  } catch (error) {
    next(error)
  }
}

export async function getInterviewById(request, response, next) {
  try {
    const interview = await Interview.findOne({
      _id: request.params.id,
      userId: request.user._id,
    })

    if (!interview) {
      return response.status(404).json({
        success: false,
        message: 'Interview not found.',
      })
    }

    response.status(200).json({
      success: true,
      interview,
    })
  } catch (error) {
    next(error)
  }
}

export async function listUserInterviews(request, response, next) {
  try {
    const interviews = await Interview.find({ userId: request.user._id }).sort({ createdAt: -1 })

    response.status(200).json({
      success: true,
      interviews,
    })
  } catch (error) {
    next(error)
  }
}
