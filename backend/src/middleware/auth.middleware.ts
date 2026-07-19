import { NextFunction, Request, Response } from 'express'
import { AppError, asyncHandler } from './error.middleware'
import { authService } from '../services/auth.service'

export type RequestUser = {
  id: string
  email: string
  role: string
}

declare global {
  namespace Express {
    interface Request {
      user?: RequestUser
    }
  }
}

export const requireAuth = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction) => {
    const header = req.headers.authorization
    if (!header?.startsWith('Bearer ')) {
      throw new AppError('Authentication required', 401)
    }

    const token = header.slice('Bearer '.length).trim()
    if (!token) {
      throw new AppError('Authentication required', 401)
    }

    const payload = authService.verifyToken(token)
    req.user = {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    }

    next()
  },
)

export const requireAdmin = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new AppError('Authentication required', 401)
    }

    if (req.user.role !== 'admin') {
      throw new AppError('Admin access required', 403)
    }

    next()
  },
)
