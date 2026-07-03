import dns from 'node:dns'
import mongoose from 'mongoose'
import { env } from './env.js'

export async function connectDB() {
  if (!env.mongoUri) {
    throw new Error('MONGODB_URI is required. Add your MongoDB Atlas connection string to backend/.env as MONGODB_URI=mongodb+srv://...')
  }

  if (env.mongoDnsServers.length) {
    dns.setServers(env.mongoDnsServers)
  }

  const target = env.mongoUri.startsWith('mongodb+srv://') ? 'MongoDB Atlas SRV URI' : 'standard MongoDB URI'
  console.log(`MongoDB target: ${target}`)

  try {
    const connection = await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
    })
    console.log(`MongoDB connected: ${connection.connection.host}`)
  } catch (error) {
    if (error.message.includes('ECONNREFUSED')) {
      throw new Error('MongoDB connection refused. The app may still be using a local URI, or your network is blocking the resolved MongoDB host. Confirm backend/.env has MONGODB_URI=mongodb+srv://... and restart the terminal.')
    }

    if (error.message.includes('bad auth') || error.message.includes('Authentication failed')) {
      throw new Error('MongoDB authentication failed. Check the username/password in MONGODB_URI and make sure the database user exists in MongoDB Atlas.')
    }

    if (error.message.includes('querySrv') || error.message.includes('ENOTFOUND')) {
      throw new Error('MongoDB Atlas host could not be resolved. Check your mongodb+srv URI, DNS settings, and internet connection.')
    }

    if (error.message.includes('IP') || error.message.includes('whitelist')) {
      throw new Error('MongoDB Atlas rejected this IP address. Add your current IP in Atlas Network Access.')
    }

    throw error
  }
}
