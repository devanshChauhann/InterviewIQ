import fs from 'fs/promises'
import { PDFParse } from 'pdf-parse'

const skillKeywords = [
  'Java',
  'Python',
  'React',
  'Node.js',
  'MongoDB',
  'SQL',
  'JavaScript',
  'TypeScript',
  'AWS',
  'Docker',
  'Kubernetes',
]

const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/i
const phoneRegex = /(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{3,5}\)?[-.\s]?)?\d{3,5}[-.\s]?\d{4,6}/

export async function parseResume(filePath) {
  try {
    const buffer = await fs.readFile(filePath)
    const parser = new PDFParse({ data: buffer })
    const parsedPdf = await parser.getText()
    await parser.destroy()
    const text = normalizeText(parsedPdf.text || '')

    return {
      extractedText: text,
      extractedSkills: extractSkills(text),
      extractedEmail: extractEmail(text),
      extractedPhone: extractPhone(text),
    }
  } catch (error) {
    const parsingError = new Error('Unable to parse resume PDF.')
    parsingError.statusCode = 422
    parsingError.cause = error
    throw parsingError
  }
}

function normalizeText(text) {
  return text.replace(/\s+/g, ' ').trim()
}

function extractEmail(text) {
  return text.match(emailRegex)?.[0] || ''
}

function extractPhone(text) {
  return text.match(phoneRegex)?.[0] || ''
}

function extractSkills(text) {
  const normalizedText = text.toLowerCase()

  return skillKeywords.filter((skill) => {
    const normalizedSkill = skill.toLowerCase().replace('.', '\\.')
    const regex = new RegExp(`\\b${normalizedSkill}\\b`, 'i')
    return regex.test(normalizedText)
  })
}
