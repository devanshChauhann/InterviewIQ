import OpenAI from 'openai'
import { env } from '../config/env.js'

const fallbackTemplates = {
  Technical: [
    'Explain a key technical concept from your resume and how you used it in a project.',
    'Describe a challenging bug you solved and the debugging approach you followed.',
    'How would you improve performance in an application related to this role?',
  ],
  Behavioral: [
    'Tell me about a time you handled a difficult technical decision.',
    'Describe a situation where you received feedback and improved your work.',
    'How do you prioritize tasks when multiple deadlines compete?',
  ],
  HR: [
    'Why are you interested in this role?',
    'What are your strengths and areas for improvement?',
    'Where do you see yourself growing over the next few years?',
  ],
}

export async function generateInterviewQuestions({
  jobRole,
  experienceLevel,
  interviewType,
  difficulty,
  questionCount,
  resumeSkills,
  resumeText,
}) {
  if (!env.openaiApiKey) {
    return generateFallbackQuestions({ interviewType, questionCount, resumeSkills, jobRole })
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
            'You generate concise mock interview questions. Return only valid structured JSON matching the schema.',
        },
        {
          role: 'user',
          content: buildPrompt({
            jobRole,
            experienceLevel,
            interviewType,
            difficulty,
            questionCount,
            resumeSkills,
            resumeText,
          }),
        },
      ],
      text: {
        format: {
          type: 'json_schema',
          name: 'interview_questions',
          strict: true,
          schema: {
            type: 'object',
            additionalProperties: false,
            properties: {
              questions: {
                type: 'array',
                minItems: questionCount,
                maxItems: questionCount,
                items: {
                  type: 'object',
                  additionalProperties: false,
                  properties: {
                    id: { type: 'number' },
                    category: { type: 'string', enum: ['Technical', 'Behavioral', 'HR'] },
                    question: { type: 'string' },
                  },
                  required: ['id', 'category', 'question'],
                },
              },
            },
            required: ['questions'],
          },
        },
      },
    })

    const parsed = JSON.parse(response.output_text)
    return normalizeQuestions(parsed.questions, questionCount)
  } catch (error) {
    console.error(`OpenAI question generation failed: ${error.message}`)
    return generateFallbackQuestions({ interviewType, questionCount, resumeSkills, jobRole })
  }
}

function buildPrompt({
  jobRole,
  experienceLevel,
  interviewType,
  difficulty,
  questionCount,
  resumeSkills,
  resumeText,
}) {
  const resumePreview = resumeText ? resumeText.slice(0, 2500) : 'No resume text available.'

  return `
Generate ${questionCount} interview questions.

Job role: ${jobRole}
Experience level: ${experienceLevel}
Interview type: ${interviewType}
Difficulty: ${difficulty}
Resume skills: ${resumeSkills.join(', ') || 'Not available'}
Resume text preview: ${resumePreview}

Rules:
- Use categories: Technical, Behavioral, HR.
- If interview type is Mixed, include a balanced mix.
- Tailor questions to the resume skills and role.
- Keep each question direct and interview-ready.
`
}

function normalizeQuestions(questions, questionCount) {
  if (!Array.isArray(questions) || questions.length === 0) {
    const error = new Error('OpenAI returned an invalid questions payload.')
    error.statusCode = 502
    throw error
  }

  return questions.slice(0, questionCount).map((question, index) => ({
    id: index + 1,
    category: normalizeCategory(question.category),
    question: String(question.question || '').trim(),
  }))
}

function normalizeCategory(category) {
  if (['Technical', 'Behavioral', 'HR'].includes(category)) {
    return category
  }

  return 'Technical'
}

function generateFallbackQuestions({ interviewType, questionCount, resumeSkills, jobRole }) {
  const categories =
    interviewType === 'Mixed' ? ['Technical', 'Behavioral', 'HR'] : [normalizeCategory(interviewType)]
  const skills = resumeSkills.length ? resumeSkills : [jobRole]

  return Array.from({ length: questionCount }, (_, index) => {
    const category = categories[index % categories.length]
    const template = fallbackTemplates[category][index % fallbackTemplates[category].length]
    const skill = skills[index % skills.length]

    return {
      id: index + 1,
      category,
      question:
        category === 'Technical'
          ? `${template} Focus your answer around ${skill}.`
          : template,
    }
  })
}
