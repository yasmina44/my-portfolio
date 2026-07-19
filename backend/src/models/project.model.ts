import { Schema, model, Document } from 'mongoose'

export interface IProject extends Document {
  title: string
  year: string
  role: string
  summary: string
  stack: string[]
  featured: boolean
  order: number
  createdAt: Date
  updatedAt: Date
}

const projectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    summary: {
      type: String,
      required: true,
      trim: true,
    },
    stack: {
      type: [String],
      default: [],
    },
    featured: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
)

export const Project = model<IProject>('Project', projectSchema)
