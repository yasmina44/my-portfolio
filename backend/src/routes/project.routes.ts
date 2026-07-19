import { Router } from 'express'
import { projectController } from '../controllers/project.controller'
import { requireAdmin, requireAuth } from '../middleware/auth.middleware'

const router = Router()

router.get('/', projectController.getAll)
router.get('/:id', projectController.getById)
router.post('/', requireAuth, requireAdmin, projectController.create)
router.put('/:id', requireAuth, requireAdmin, projectController.update)
router.delete('/:id', requireAuth, requireAdmin, projectController.remove)

export default router
