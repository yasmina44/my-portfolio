import { Router } from 'express'
import { hobbyController } from '../controllers/hobby.controller'
import { requireAdmin, requireAuth } from '../middleware/auth.middleware'

const router = Router()

router.get('/', hobbyController.getAll)
router.get('/:id', hobbyController.getById)
router.post('/', requireAuth, requireAdmin, hobbyController.create)
router.put('/:id', requireAuth, requireAdmin, hobbyController.update)
router.delete('/:id', requireAuth, requireAdmin, hobbyController.remove)

export default router
