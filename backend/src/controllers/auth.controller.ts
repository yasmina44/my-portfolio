import { Request, Response } from 'express'
import { asyncHandler } from '../middleware/error.middleware'
import { authService } from '../services/auth.service'

export const authController = {
  login: asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.login(req.body)
    res.status(200).json({
      success: true,
      message: 'Logged in successfully',
      data: result,
    })
  }),

  me: asyncHandler(async (req: Request, res: Response) => {
    const user = await authService.getMe(req.user!.id)
    res.status(200).json({
      success: true,
      data: user,
    })
  }),
}
