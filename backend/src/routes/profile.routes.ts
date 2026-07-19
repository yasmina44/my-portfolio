import { Router } from 'express'
import { profileController } from '../controllers/profile.controller'
import { requireAdmin, requireAuth } from '../middleware/auth.middleware'

const router = Router()

router.get('/', profileController.get)
router.put('/', requireAuth, requireAdmin, profileController.update)

export default router
