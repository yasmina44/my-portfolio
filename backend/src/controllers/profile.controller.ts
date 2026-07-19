import { Request, Response } from 'express'
import { asyncHandler } from '../middleware/error.middleware'
import { profileService } from '../services/profile.service'

export const profileController = {
  get: asyncHandler(async (_req: Request, res: Response) => {
    const profile = await profileService.getProfile()
    res.status(200).json({ success: true, data: profile })
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const profile = await profileService.updateProfile(req.body)
    res.status(200).json({ success: true, data: profile })
  }),
}
