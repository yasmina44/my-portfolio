import { Request, Response } from 'express'
import { asyncHandler } from '../middleware/error.middleware'
import { contactService } from '../services/contact.service'

export const contactController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const contact = await contactService.createMessage(req.body)
    res.status(201).json({
      success: true,
      message: 'Message received successfully',
      data: contact,
    })
  }),

  getAll: asyncHandler(async (_req: Request, res: Response) => {
    const contacts = await contactService.getAll()
    res.status(200).json({ success: true, data: contacts })
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const contact = await contactService.getById(String(req.params.id))
    res.status(200).json({ success: true, data: contact })
  }),
}
