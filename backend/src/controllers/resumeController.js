import fs from 'fs/promises'
import Resume from '../models/Resume.js'
import { parseResume } from '../services/resumeParserService.js'

export async function uploadResume(request, response, next) {
  try {
    if (!request.file) {
      return response.status(400).json({
        success: false,
        message: 'No resume file uploaded.',
      })
    }

    const parsedResume = await parseResume(request.file.path)
    const resume = await Resume.create({
      userId: request.user._id,
      originalFileName: request.file.originalname,
      filePath: request.file.path,
      ...parsedResume,
    })

    response.status(201).json({
      success: true,
      resumeId: resume._id,
      skills: resume.extractedSkills,
      email: resume.extractedEmail,
      phone: resume.extractedPhone,
    })
  } catch (error) {
    if (request.file?.path) {
      await fs.rm(request.file.path, { force: true }).catch(() => {})
    }

    next(error)
  }
}

export async function getResumeById(request, response, next) {
  try {
    const resume = await Resume.findOne({
      _id: request.params.id,
      userId: request.user._id,
    })

    if (!resume) {
      return response.status(404).json({
        success: false,
        message: 'Resume not found.',
      })
    }

    response.status(200).json({
      success: true,
      resume,
    })
  } catch (error) {
    next(error)
  }
}

export async function getCurrentUserResume(request, response, next) {
  try {
    const resume = await Resume.findOne({
      userId: request.user._id,
    }).sort({ uploadedAt: -1 })

    if (!resume) {
      return response.status(404).json({
        success: false,
        message: 'No resume found for this user.',
      })
    }

    response.status(200).json({
      success: true,
      resume,
    })
  } catch (error) {
    next(error)
  }
}
