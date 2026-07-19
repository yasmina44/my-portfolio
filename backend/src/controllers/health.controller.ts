import { Request, Response } from 'express'
import mongoose from 'mongoose'

export function getHealth(_req: Request, res: Response) {
  const mongoReady = mongoose.connection.readyState === 1

  res.status(mongoReady ? 200 : 503).json({
    success: mongoReady,
    message: mongoReady
      ? 'Portfolio API is running'
      : 'Portfolio API is up but MongoDB is disconnected',
    mongodb: mongoReady ? 'connected' : 'disconnected',
    year: '2025–2026',
  })
}
