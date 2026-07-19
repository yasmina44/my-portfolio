import cors, { type CorsOptions } from 'cors'
import express, { Application } from 'express'
import swaggerUi from 'swagger-ui-express'
import { env } from './config/env'
import { swaggerSpec } from './config/swagger'
import {
  errorHandler,
  notFoundHandler,
} from './middleware/error.middleware'
import apiRoutes from './routes'

const app: Application = express()

const corsOptions: CorsOptions = {
  origin(origin, callback) {
    // Same-origin tools (curl, Postman, server-to-server) send no Origin
    if (!origin) {
      callback(null, true)
      return
    }

    if (env.corsOrigins.includes(origin)) {
      callback(null, true)
      return
    }

    // Local Vite / LAN preview while developing
    if (
      env.nodeEnv !== 'production' &&
      /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
    ) {
      callback(null, true)
      return
    }

    callback(new Error(`CORS blocked for origin: ${origin}`))
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Accept', 'Authorization'],
  optionsSuccessStatus: 204,
}

app.use(cors(corsOptions))
app.options(/.*/, cors(corsOptions))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customSiteTitle: 'Portfolio API Docs',
  }),
)

app.get('/api-docs.json', (_req, res) => {
  res.status(200).json(swaggerSpec)
})

app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Yasmin Ahmed Portfolio API',
    version: '1.0.0',
    docs: '/api-docs',
    endpoints: {
      health: 'GET /api/health',
      login: 'POST /api/auth/login',
      me: 'GET /api/auth/me',
      profile: 'GET /api/profile',
      projects: 'GET /api/projects',
      hobbies: 'GET /api/hobbies',
      contact: 'POST /api/contact',
    },
  })
})

app.use('/api', apiRoutes)
app.use(notFoundHandler)
app.use(errorHandler)

export default app
