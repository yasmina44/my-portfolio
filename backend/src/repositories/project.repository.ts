import { Project, IProject } from '../models/project.model'

export const projectRepository = {
  findAll(): Promise<IProject[]> {
    return Project.find().sort({ order: 1, createdAt: -1 }).exec()
  },

  findById(id: string): Promise<IProject | null> {
    return Project.findById(id).exec()
  },

  create(data: Partial<IProject>): Promise<IProject> {
    return Project.create(data)
  },

  async update(id: string, data: Partial<IProject>): Promise<IProject | null> {
    return Project.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).exec()
  },

  async remove(id: string): Promise<IProject | null> {
    return Project.findByIdAndDelete(id).exec()
  },
}
