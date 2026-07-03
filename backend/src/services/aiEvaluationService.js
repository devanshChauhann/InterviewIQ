import OpenAI from 'openai'
import { env } from '../config/env.js'

export async function evaluateAnswer({ question, answer, interview }) {
  if (!env.openaiApiKey) {
    return generateFallbackEvaluation({ question, answer })
  }

  try {
    const client = new OpenAI({
      apiKey: env.openaiApiKey,
    })

    const response = await client.responses.create({
      model: env.openaiModel,
      input: [
        {
          role: 'system',
          content:
            'You are an expert interview evaluator. Return only valid structured JSON matching the schema.',
        },
        {
          role: 'user',
          content: buildEvaluationPrompt({ question, answer, interview }),
        },
      ],
      text: {
        format: {
          type: 'json_schema',
          name: 'answer_evaluation',
          strict: true,
          schema: {
            type: 'object',
            additionalProperties: false,
            properties: {
              score: { type: 'number', minimum: 0, maximum: 100 },
              strengths: { type: 'array', items: { type: 'string' } },
              weaknesses: { type: 'array', items: { type: 'string' } },
              suggestions: { type: 'array', items: { type: 'string' } },
              idealAnswer: { type: 'string' },
            },
            required: ['score', 'strengths', 'weaknesses', 'suggestions', 'idealAnswer'],
          },
        },
      },
    })

    return normalizeEvaluation(JSON.parse(response.output_text))
  } catch (error) {
    console.error(`OpenAI answer evaluation failed: ${error.message}`)
    return generateFallbackEvaluation({ question, answer })
  }
}

export function generateFinalReport(evaluations) {
  const answeredCount = evaluations.length
  const overallScore =
    answeredCount === 0
      ? 0
      : Math.round(evaluations.reduce((sum, evaluation) => sum + evaluation.score, 0) / answeredCount)
  const technicalScore = calculateScoreByKeyword(evaluations, [
    'technical',
    'algorithm',
    'api',
    'database',
    'react',
    'code',
  ])
  const communicationScore = Math.round(overallScore * 0.94 + 4)
  const confidenceScore = Math.round(overallScore * 0.9 + 6)

  return {
    overallScore: clampScore(overallScore),
    technicalScore: clampScore(technicalScore || overallScore),
    communicationScore: clampScore(communicationScore),
    confidenceScore: clampScore(confidenceScore),
    questionsAnswered: answeredCount,
    overallStrengths: uniqueList(evaluations.flatMap((evaluation) => evaluation.strengths)).slice(0, 5),
    overallWeaknesses: uniqueList(evaluations.flatMap((evaluation) => evaluation.weaknesses)).slice(0, 5),
    recommendations: buildRecommendations(evaluations, overallScore),
  }
}

function buildEvaluationPrompt({ question, answer, interview }) {
  return `
Evaluate this mock interview answer.

Job role: ${interview.jobRole}
Interview type: ${interview.interviewType}
Difficulty: ${interview.difficulty}
Question: ${question}
Answer: ${answer}

Evaluate technical accuracy, completeness, communication clarity, and problem solving.
Return a fair score from 0 to 100 with concrete strengths, weaknesses, suggestions, and an ideal answer.
`
}

function normalizeEvaluation(evaluation) {
  return {
    score: clampScore(evaluation.score),
    strengths: normalizeStringArray(evaluation.strengths, ['Shows relevant understanding.']),
    weaknesses: normalizeStringArray(evaluation.weaknesses, ['Could add more depth.']),
    suggestions: normalizeStringArray(evaluation.suggestions, ['Use a clearer structure and include examples.']),
    idealAnswer: String(evaluation.idealAnswer || 'A strong answer should define the concept, explain how it works, and include a practical example.'),
  }
}

function generateFallbackEvaluation({ question, answer }) {
  const wordCount = answer.trim().split(/\s+/).filter(Boolean).length
  const hasExample = /\b(example|project|used|implemented|built)\b/i.test(answer)
  const hasExplanation = wordCount >= 25
  const score = clampScore(50 + Math.min(wordCount, 80) * 0.4 + (hasExample ? 10 : 0) + (hasExplanation ? 8 : 0))

  return {
    score,
    strengths: [
      hasExplanation ? 'Answer provides a reasonable explanation.' : 'Answer attempts to address the question.',
      hasExample ? 'Includes practical context or an example.' : 'Covers the main topic at a high level.',
    ],
    weaknesses: [
      wordCount < 35 ? 'Answer is brief and needs more detail.' : 'Could be more concise and structured.',
      'Could mention tradeoffs or deeper implementation details.',
    ],
    suggestions: [
      'Use a simple structure: definition, how it works, example, and tradeoffs.',
      'Add one concrete project or implementation example.',
    ],
    idealAnswer: `A strong answer to "${question}" should define the concept, explain the mechanism, mention important tradeoffs, and connect it to a practical implementation example.`,
  }
}

function calculateScoreByKeyword(evaluations, keywords) {
  const matching = evaluations.filter((evaluation) =>
    keywords.some((keyword) => `${evaluation.question} ${evaluation.answer}`.toLowerCase().includes(keyword)),
  )

  if (matching.length === 0) return 0

  return Math.round(matching.reduce((sum, evaluation) => sum + evaluation.score, 0) / matching.length)
}

function buildRecommendations(evaluations, overallScore) {
  const weaknessText = evaluations.flatMap((evaluation) => evaluation.weaknesses).join(' ').toLowerCase()
  const recommendations = []

  if (overallScore < 75) {
    recommendations.push('Practice giving complete answers with examples and tradeoffs.')
  }

  if (weaknessText.includes('detail') || weaknessText.includes('depth')) {
    recommendations.push('Add more implementation depth and explain why your approach works.')
  }

  if (weaknessText.includes('structure') || weaknessText.includes('concise')) {
    recommendations.push('Use a structured answer format to improve clarity.')
  }

  recommendations.push('Review ideal answers and retry weak questions in a focused practice round.')

  return uniqueList(recommendations).slice(0, 5)
}

function normalizeStringArray(value, fallback) {
  if (!Array.isArray(value)) return fallback

  const normalized = value.map((item) => String(item).trim()).filter(Boolean)
  return normalized.length ? normalized : fallback
}

function uniqueList(items) {
  return [...new Set(items.filter(Boolean))]
}

function clampScore(score) {
  const numericScore = Number(score)

  if (Number.isNaN(numericScore)) return 0
  return Math.min(Math.max(Math.round(numericScore), 0), 100)
}
