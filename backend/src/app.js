import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import { env } from './config/env.js'
import analyticsRoutes from './routes/analyticsRoutes.js'
import authRoutes from './routes/authRoutes.js'
import evaluationRoutes from './routes/evaluationRoutes.js'
import healthRoutes from './routes/healthRoutes.js'
import interviewRoutes from './routes/interviewRoutes.js'
import resumeRoutes from './routes/resumeRoutes.js'
import { errorHandler } from './middleware/errorHandler.js'
import { notFoundHandler } from './middleware/notFoundHandler.js'
import { requireDatabase } from './middleware/requireDatabase.js'

const app = express()
const allowedOrigins = new Set([
  ...env.clientUrls,
  'http://localhost:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
])

function isAllowedDevOrigin(origin) {
  if (env.nodeEnv !== 'development') return false

  try {
    const { hostname, port, protocol } = new URL(origin)
    const isVitePort = port === '5173' || port === '5174'
    const isLocalHost = hostname === 'localhost' || hostname === '127.0.0.1'
    const isPrivateLanHost = /^(10|192\.168|172\.(1[6-9]|2\d|3[0-1]))\./.test(hostname)

    return protocol === 'http:' && isVitePort && (isLocalHost || isPrivateLanHost)
  } catch {
    return false
  }
}

app.use(helmet())
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin) || isAllowedDevOrigin(origin)) {
        callback(null, true)
        return
      }

      callback(new Error(`CORS blocked request from origin: ${origin}`))
    },
    credentials: true,
  }),
)
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true }))

if (env.nodeEnv === 'development') {
  app.use(morgan('dev'))
}

app.use('/api/health', healthRoutes)
app.use('/api/v1', requireDatabase)
app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/resume', resumeRoutes)
app.use('/api/v1/interviews', interviewRoutes)
app.use('/api/v1/evaluations', evaluationRoutes)
app.use('/api/v1/analytics', analyticsRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

export default app
