import { Schema, model, Document } from 'mongoose'

export interface IHobby extends Document {
  title: string
  summary: string
  order: number
  createdAt: Date
  updatedAt: Date
}

const hobbySchema = new Schema<IHobby>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    summary: {
      type: String,
      required: true,
      trim: true,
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

export const Hobby = model<IHobby>('Hobby', hobbySchema)
