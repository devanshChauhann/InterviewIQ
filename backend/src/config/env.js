import dotenv from 'dotenv'

dotenv.config({ override: true })

function cleanEnvValue(value = '') {
  return value
    .trim()
    .replace(/^\[(.*)\]\(.*\)$/, '$1')
    .replace(/^['"]|['"]$/g, '')
}

function parseList(value = '') {
  return cleanEnvValue(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

const mongoUri = cleanEnvValue(
  process.env.MONGODB_URI || process.env.MONGO_URI || process.env.DATABASE_URL || '',
)

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: cleanEnvValue(process.env.CLIENT_URL || process.env.FRONTEND_URL || 'http://localhost:5173'),
  clientUrls: parseList(process.env.CLIENT_URL || process.env.FRONTEND_URL || 'http://localhost:5173'),
  mongoUri,
  mongoDnsServers: parseList(process.env.MONGODB_DNS_SERVERS || ''),
  jwtSecret: cleanEnvValue(process.env.JWT_SECRET || 'replace-this-jwt-secret-in-production'),
  jwtExpiresIn: cleanEnvValue(process.env.JWT_EXPIRES_IN || '7d'),
  openaiApiKey: cleanEnvValue(process.env.OPENAI_API_KEY || ''),
  openaiModel: cleanEnvValue(process.env.OPENAI_MODEL || 'gpt-4.1-mini'),
}
