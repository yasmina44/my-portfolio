import connectDatabase from './config/database'
import { env } from './config/env'
import app from './app'
import { authService } from './services/auth.service'

async function bootstrap() {
  await connectDatabase()
  await authService.ensureAdminUser()

  app.listen(env.port, () => {
    console.log(`Portfolio API running on http://localhost:${env.port}`)
    console.log(`Environment: ${env.nodeEnv}`)
  })
}

bootstrap().catch((error) => {
  console.error('Failed to start server:', error)
  process.exit(1)
})
