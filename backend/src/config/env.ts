import path from 'path'
import dotenv from 'dotenv'

dotenv.config({ path: path.resolve(__dirname, '../../.env') })

function required(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

const defaultCorsOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]

function parseCorsOrigins(): string[] {
  const raw = process.env.CORS_ORIGIN?.trim()
  if (!raw) return defaultCorsOrigins

  const origins = raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  return origins.length > 0 ? origins : defaultCorsOrigins
}

export const env = {
  port: Number(process.env.PORT) || 4000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: required('MONGODB_URI'),
  corsOrigins: parseCorsOrigins(),
  jwtSecret: required('JWT_SECRET'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN?.trim() || '7d',
  adminEmail:
    process.env.ADMIN_EMAIL?.trim().toLowerCase() || 'admin@luulsolutions.com',
  adminPassword: process.env.ADMIN_PASSWORD?.trim() || 'ChangeMe123!',
  adminName: process.env.ADMIN_NAME?.trim() || 'Yasmin Ahmed',
}
