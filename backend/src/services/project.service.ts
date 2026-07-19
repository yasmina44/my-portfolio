import { AppError } from '../middleware/error.middleware'
import { IProject } from '../models/project.model'
import { projectRepository } from '../repositories/project.repository'

export const projectService = {
  async getAll() {
    return projectRepository.findAll()
  },

  async getById(id: string) {
    const project = await projectRepository.findById(id)
    if (!project) {
      throw new AppError('Project not found', 404)
    }
    return project
  },

  async create(data: Partial<IProject>) {
    if (!data.title || !data.year || !data.role || !data.summary) {
      throw new AppError('Title, year, role, and summary are required', 400)
    }
    return projectRepository.create(data)
  },

  async update(id: string, data: Partial<IProject>) {
    const updated = await projectRepository.update(id, data)
    if (!updated) {
      throw new AppError('Project not found', 404)
    }
    return updated
  },

  async remove(id: string) {
    const deleted = await projectRepository.remove(id)
    if (!deleted) {
      throw new AppError('Project not found', 404)
    }
    return deleted
  },
}
