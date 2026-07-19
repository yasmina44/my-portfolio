import { Request, Response } from 'express'
import { asyncHandler } from '../middleware/error.middleware'
import { hobbyService } from '../services/hobby.service'

export const hobbyController = {
  getAll: asyncHandler(async (_req: Request, res: Response) => {
    const hobbies = await hobbyService.getAll()
    res.status(200).json({ success: true, data: hobbies })
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const hobby = await hobbyService.getById(String(req.params.id))
    res.status(200).json({ success: true, data: hobby })
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const hobby = await hobbyService.create(req.body)
    res.status(201).json({ success: true, data: hobby })
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const hobby = await hobbyService.update(String(req.params.id), req.body)
    res.status(200).json({ success: true, data: hobby })
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await hobbyService.remove(String(req.params.id))
    res.status(200).json({ success: true, message: 'Hobby deleted' })
  }),
}
