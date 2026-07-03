import mongoose from 'mongoose'
import Evaluation from '../models/Evaluation.js'
import Interview from '../models/Interview.js'

const skillKeywords = ['React', 'JavaScript', 'MongoDB', 'System Design', 'DSA', 'SQL', 'Node.js', 'Python']

export async function getOverview(userId) {
  const userObjectId = toObjectId(userId)
  const [interviewStats] = await Interview.aggregate([
    { $match: { userId: userObjectId } },
    {
      $group: {
        _id: null,
        totalInterviews: { $sum: 1 },
        completedInterviews: {
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] },
        },
        averageScore: { $avg: '$finalReport.overallScore' },
        bestScore: { $max: '$finalReport.overallScore' },
        questionsAnswered: { $sum: '$finalReport.questionsAnswered' },
      },
    },
  ])

  return {
    totalInterviews: interviewStats?.totalInterviews || 0,
    completedInterviews: interviewStats?.completedInterviews || 0,
    averageScore: Math.round(interviewStats?.averageScore || 0),
    bestScore: Math.round(interviewStats?.bestScore || 0),
    practiceHours: Math.round(((interviewStats?.questionsAnswered || 0) * 3) / 60),
  }
}

export async function getTrends(userId) {
  return Interview.aggregate([
    {
      $match: {
        userId: toObjectId(userId),
        status: 'completed',
        'finalReport.overallScore': { $exists: true },
      },
    },
    { $sort: { createdAt: 1 } },
    {
      $project: {
        _id: 0,
        date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        score: '$finalReport.overallScore',
      },
    },
  ])
}

export async function getSkillAnalytics(userId) {
  const evaluations = await Evaluation.find({ userId }).select('question answer score').lean()
  const skillScores = {}

  for (const skill of skillKeywords) {
    const normalizedSkill = skill.toLowerCase()
    const matchingEvaluations = evaluations.filter((evaluation) =>
      `${evaluation.question} ${evaluation.answer}`.toLowerCase().includes(normalizedSkill),
    )

    if (matchingEvaluations.length > 0) {
      skillScores[skill] = Math.round(
        matchingEvaluations.reduce((sum, evaluation) => sum + evaluation.score, 0) /
          matchingEvaluations.length,
      )
    }
  }

  return skillScores
}

export async function getWeaknesses(userId) {
  const result = await Evaluation.aggregate([
    { $match: { userId: toObjectId(userId) } },
    { $unwind: '$weaknesses' },
    {
      $group: {
        _id: '$weaknesses',
        count: { $sum: 1 },
      },
    },
    { $sort: { count: -1 } },
    { $limit: 5 },
    {
      $project: {
        _id: 0,
        weakness: '$_id',
      },
    },
  ])

  return {
    weaknesses: result.map((item) => normalizeWeaknessLabel(item.weakness)),
  }
}

export async function getRecommendations(userId) {
  const [{ weaknesses }, skillAnalytics] = await Promise.all([
    getWeaknesses(userId),
    getSkillAnalytics(userId),
  ])
  const recommendations = new Set()

  if (Object.entries(skillAnalytics).some(([, score]) => score < 70)) {
    recommendations.add('Practice DSA problems')
  }

  if (weaknesses.some((weakness) => /sql|database|optimization/i.test(weakness))) {
    recommendations.add('Improve SQL query optimization')
  }

  if (weaknesses.some((weakness) => /communication|behavioral|story/i.test(weakness))) {
    recommendations.add('Work on behavioral storytelling')
  }

  if (weaknesses.some((weakness) => /system design|architecture|scale/i.test(weakness))) {
    recommendations.add('Review system design fundamentals')
  }

  if (recommendations.size === 0) {
    recommendations.add('Retake weak interview categories for targeted improvement')
    recommendations.add('Review feedback reports and practice concise answers')
  }

  return {
    recommendations: [...recommendations],
  }
}

export async function getAchievements(userId) {
  const overview = await getOverview(userId)
  const achievements = []

  if (overview.totalInterviews >= 1) achievements.push('First Interview')
  if (overview.bestScore >= 90) achievements.push('Top Performer')
  if (overview.completedInterviews >= 5) achievements.push('Consistent Learner')
  if (overview.completedInterviews >= 20) achievements.push('Interview Master')

  return {
    achievements,
  }
}

export async function getMonthlyStats(userId) {
  const now = new Date()
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1)
  const [stats] = await Interview.aggregate([
    {
      $match: {
        userId: toObjectId(userId),
        status: 'completed',
        createdAt: { $gte: monthStart, $lt: nextMonthStart },
      },
    },
    {
      $group: {
        _id: null,
        interviewsCompletedThisMonth: { $sum: 1 },
        averageMonthlyScore: { $avg: '$finalReport.overallScore' },
      },
    },
  ])
  const [roleStats] = await Interview.aggregate([
    {
      $match: {
        userId: toObjectId(userId),
        createdAt: { $gte: monthStart, $lt: nextMonthStart },
      },
    },
    {
      $group: {
        _id: '$jobRole',
        count: { $sum: 1 },
      },
    },
    { $sort: { count: -1 } },
    { $limit: 1 },
  ])

  return {
    interviewsCompletedThisMonth: stats?.interviewsCompletedThisMonth || 0,
    averageMonthlyScore: Math.round(stats?.averageMonthlyScore || 0),
    mostPracticedRole: roleStats?._id || null,
  }
}

export async function getFullAnalytics(userId) {
  const [overview, trends, skills, weaknesses, recommendations, achievements, monthly] =
    await Promise.all([
      getOverview(userId),
      getTrends(userId),
      getSkillAnalytics(userId),
      getWeaknesses(userId),
      getRecommendations(userId),
      getAchievements(userId),
      getMonthlyStats(userId),
    ])

  return {
    overview,
    trends,
    skills,
    ...weaknesses,
    ...recommendations,
    ...achievements,
    monthly,
  }
}

function toObjectId(id) {
  return new mongoose.Types.ObjectId(id)
}

function normalizeWeaknessLabel(weakness) {
  const value = weakness.toLowerCase()

  if (value.includes('system design') || value.includes('architecture')) return 'System Design'
  if (value.includes('sql') || value.includes('database')) return 'SQL Optimization'
  if (value.includes('communication') || value.includes('behavioral')) return 'Behavioral Communication'
  if (value.includes('detail') || value.includes('depth')) return 'Technical Depth'
  return weakness
}
