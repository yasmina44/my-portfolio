import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { env } from '../config/env'
import { AppError } from '../middleware/error.middleware'
import { userRepository } from '../repositories/user.repository'

export type AuthUser = {
  id: string
  email: string
  name: string
  role: string
}

export type AuthTokenPayload = {
  sub: string
  email: string
  role: string
}

function toAuthUser(user: {
  _id: { toString(): string }
  email: string
  name: string
  role: string
}): AuthUser {
  return {
    id: user._id.toString(),
    email: user.email,
    name: user.name,
    role: user.role,
  }
}

export const authService = {
  signToken(user: AuthUser): string {
    const payload: AuthTokenPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    }

    return jwt.sign(payload, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn,
    } as jwt.SignOptions)
  },

  verifyToken(token: string): AuthTokenPayload {
    try {
      return jwt.verify(token, env.jwtSecret) as AuthTokenPayload
    } catch {
      throw new AppError('Invalid or expired token', 401)
    }
  },

  async login(input: { email?: string; password?: string }) {
    const email = input.email?.trim().toLowerCase()
    const password = input.password

    if (!email || !password) {
      throw new AppError('Email and password are required', 400)
    }

    const user = await userRepository.findByEmail(email)
    if (!user) {
      throw new AppError('Invalid email or password', 401)
    }

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) {
      throw new AppError('Invalid email or password', 401)
    }

    const authUser = toAuthUser(user)
    const token = this.signToken(authUser)

    return { user: authUser, token }
  },

  async getMe(userId: string) {
    const user = await userRepository.findById(userId)
    if (!user) {
      throw new AppError('User not found', 404)
    }
    return toAuthUser(user)
  },

  async ensureAdminUser() {
    const existing = await userRepository.count()
    if (existing > 0) return

    const passwordHash = await bcrypt.hash(env.adminPassword, 12)
    await userRepository.create({
      email: env.adminEmail,
      passwordHash,
      name: env.adminName,
      role: 'admin',
    })

    console.log(`Admin user created: ${env.adminEmail}`)
  },
}
