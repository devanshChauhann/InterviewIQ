import mongoose from 'mongoose'

const resumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  originalFileName: {
    type: String,
    required: true,
    trim: true,
  },
  filePath: {
    type: String,
    required: true,
  },
  extractedText: {
    type: String,
    default: '',
  },
  extractedSkills: {
    type: [String],
    default: [],
  },
  extractedEmail: {
    type: String,
    default: '',
  },
  extractedPhone: {
    type: String,
    default: '',
  },
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
})

const Resume = mongoose.model('Resume', resumeSchema)

export default Resume
