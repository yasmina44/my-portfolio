import { Hobby, IHobby } from '../models/hobby.model'

export const hobbyRepository = {
  findAll(): Promise<IHobby[]> {
    return Hobby.find().sort({ order: 1, createdAt: -1 }).exec()
  },

  findById(id: string): Promise<IHobby | null> {
    return Hobby.findById(id).exec()
  },

  create(data: Partial<IHobby>): Promise<IHobby> {
    return Hobby.create(data)
  },

  async update(id: string, data: Partial<IHobby>): Promise<IHobby | null> {
    return Hobby.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).exec()
  },

  async remove(id: string): Promise<IHobby | null> {
    return Hobby.findByIdAndDelete(id).exec()
  },
}
