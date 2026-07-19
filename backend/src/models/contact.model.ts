import { Schema, model, Document } from 'mongoose'

export type ContactStatus = 'new' | 'read' | 'archived'

export interface IContact extends Document {
  name: string
  email: string
  message: string
  status: ContactStatus
  createdAt: Date
  updatedAt: Date
}

const contactSchema = new Schema<IContact>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    status: {
      type: String,
      enum: ['new', 'read', 'archived'],
      default: 'new',
    },
  },
  {
    timestamps: true,
  },
)

export const Contact = model<IContact>('Contact', contactSchema)
