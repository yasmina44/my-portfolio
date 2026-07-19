import { AppError } from '../middleware/error.middleware'
import { IProfile } from '../models/profile.model'
import { profileRepository } from '../repositories/profile.repository'

export const profileService = {
  async getProfile() {
    const profile = await profileRepository.findOne()
    if (!profile) {
      throw new AppError('Profile not found. Run npm run seed first.', 404)
    }
    return profile
  },

  async updateProfile(data: Partial<IProfile>) {
    return profileRepository.upsert(data)
  },
}
