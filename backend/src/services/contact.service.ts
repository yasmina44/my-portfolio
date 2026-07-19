import { AppError } from '../middleware/error.middleware'
import { contactRepository } from '../repositories/contact.repository'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const contactService = {
  async createMessage(input: {
    name?: string
    email?: string
    message?: string
  }) {
    const name = input.name?.trim()
    const email = input.email?.trim().toLowerCase()
    const message = input.message?.trim()

    if (!name || !email || !message) {
      throw new AppError('Name, email, and message are required', 400)
    }

    if (!emailPattern.test(email)) {
      throw new AppError('Please provide a valid email address', 400)
    }

    if (message.length < 10) {
      throw new AppError('Message must be at least 10 characters', 400)
    }

    return contactRepository.create({ name, email, message })
  },

  async getAll() {
    return contactRepository.findAll()
  },

  async getById(id: string) {
    const contact = await contactRepository.findById(id)
    if (!contact) {
      throw new AppError('Contact message not found', 404)
    }
    return contact
  },
}
