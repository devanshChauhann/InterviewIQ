import mongoose from 'mongoose'

const questionSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      enum: ['Technical', 'Behavioral', 'HR'],
      required: true,
    },
    question: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false },
)

const interviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    resumeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resume',
      required: true,
    },
    jobRole: {
      type: String,
      required: true,
      trim: true,
    },
    experienceLevel: {
      type: String,
      required: true,
      trim: true,
    },
    interviewType: {
      type: String,
      required: true,
      enum: ['Technical', 'Behavioral', 'HR', 'Mixed'],
    },
    difficulty: {
      type: String,
      required: true,
      enum: ['Easy', 'Medium', 'Hard'],
    },
    questions: {
      type: [questionSchema],
      default: [],
    },
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed'],
      default: 'pending',
    },
    finalReport: {
      overallScore: {
        type: Number,
        min: 0,
        max: 100,
      },
      technicalScore: {
        type: Number,
        min: 0,
        max: 100,
      },
      communicationScore: {
        type: Number,
        min: 0,
        max: 100,
      },
      confidenceScore: {
        type: Number,
        min: 0,
        max: 100,
      },
      questionsAnswered: {
        type: Number,
        default: 0,
      },
      overallStrengths: {
        type: [String],
        default: [],
      },
      overallWeaknesses: {
        type: [String],
        default: [],
      },
      recommendations: {
        type: [String],
        default: [],
      },
    },
  },
  {
    timestamps: true,
  },
)

const Interview = mongoose.model('Interview', interviewSchema)

export default Interview
