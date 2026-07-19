import { Router } from 'express'
import { contactController } from '../controllers/contact.controller'
import { requireAdmin, requireAuth } from '../middleware/auth.middleware'

const router = Router()

router.post('/', contactController.create)
router.get('/', requireAuth, requireAdmin, contactController.getAll)
router.get('/:id', requireAuth, requireAdmin, contactController.getById)

export default router
