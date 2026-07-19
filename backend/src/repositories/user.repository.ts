import { User, IUser } from '../models/user.model'

export const userRepository = {
  findByEmail(email: string): Promise<IUser | null> {
    return User.findOne({ email: email.toLowerCase() })
      .select('+passwordHash')
      .exec()
  },

  findById(id: string): Promise<IUser | null> {
    return User.findById(id).exec()
  },

  create(data: {
    email: string
    passwordHash: string
    name: string
    role?: 'admin'
  }): Promise<IUser> {
    return User.create(data)
  },

  count(): Promise<number> {
    return User.countDocuments().exec()
  },
}
