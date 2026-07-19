import { Router } from 'express'
import { getHealth } from '../controllers/health.controller'
import authRoutes from './auth.routes'
import contactRoutes from './contact.routes'
import hobbyRoutes from './hobby.routes'
import profileRoutes from './profile.routes'
import projectRoutes from './project.routes'

const router = Router()

router.get('/health', getHealth)
router.use('/auth', authRoutes)
router.use('/profile', profileRoutes)
router.use('/projects', projectRoutes)
router.use('/hobbies', hobbyRoutes)
router.use('/contact', contactRoutes)

export default router
