import app from './app.js'
import { connectDB } from './config/db.js'
import { env } from './config/env.js'

async function startServer() {
  app.listen(env.port, () => {
    console.log(`MockInterview API running on http://localhost:${env.port}`)
  })

  try {
    await connectDB()
  } catch (error) {
    console.error(`MongoDB unavailable: ${error.message}`)
  }
}

startServer()
