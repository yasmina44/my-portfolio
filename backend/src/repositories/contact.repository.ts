import { Contact, IContact } from '../models/contact.model'

export const contactRepository = {
  create(data: Partial<IContact>): Promise<IContact> {
    return Contact.create(data)
  },

  findAll(): Promise<IContact[]> {
    return Contact.find().sort({ createdAt: -1 }).exec()
  },

  findById(id: string): Promise<IContact | null> {
    return Contact.findById(id).exec()
  },
}
