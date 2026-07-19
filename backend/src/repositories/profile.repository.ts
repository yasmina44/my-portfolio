import { Profile, IProfile } from '../models/profile.model'

export const profileRepository = {
  findOne(): Promise<IProfile | null> {
    return Profile.findOne().exec()
  },

  create(data: Partial<IProfile>): Promise<IProfile> {
    return Profile.create(data)
  },

  async upsert(data: Partial<IProfile>): Promise<IProfile> {
    const existing = await Profile.findOne().exec()
    if (existing) {
      Object.assign(existing, data)
      return existing.save()
    }
    return Profile.create(data)
  },
}
