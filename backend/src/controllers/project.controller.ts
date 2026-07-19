import { Request, Response } from 'express'
import { asyncHandler } from '../middleware/error.middleware'
import { projectService } from '../services/project.service'

export const projectController = {
  getAll: asyncHandler(async (_req: Request, res: Response) => {
    const projects = await projectService.getAll()
    res.status(200).json({ success: true, data: projects })
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const project = await projectService.getById(String(req.params.id))
    res.status(200).json({ success: true, data: project })
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const project = await projectService.create(req.body)
    res.status(201).json({ success: true, data: project })
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const project = await projectService.update(String(req.params.id), req.body)
    res.status(200).json({ success: true, data: project })
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await projectService.remove(String(req.params.id))
    res.status(200).json({ success: true, message: 'Project deleted' })
  }),
}
