import { AppError } from '../middleware/error.middleware'
import { IHobby } from '../models/hobby.model'
import { hobbyRepository } from '../repositories/hobby.repository'

export const hobbyService = {
  async getAll() {
    return hobbyRepository.findAll()
  },

  async getById(id: string) {
    const hobby = await hobbyRepository.findById(id)
    if (!hobby) {
      throw new AppError('Hobby not found', 404)
    }
    return hobby
  },

  async create(data: Partial<IHobby>) {
    if (!data.title || !data.summary) {
      throw new AppError('Title and summary are required', 400)
    }
    return hobbyRepository.create(data)
  },

  async update(id: string, data: Partial<IHobby>) {
    const updated = await hobbyRepository.update(id, data)
    if (!updated) {
      throw new AppError('Hobby not found', 404)
    }
    return updated
  },

  async remove(id: string) {
    const deleted = await hobbyRepository.remove(id)
    if (!deleted) {
      throw new AppError('Hobby not found', 404)
    }
    return deleted
  },
}
