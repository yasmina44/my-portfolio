import { Schema, model, Document } from 'mongoose'

export interface IProfile extends Document {
  name: string
  role: string
  email: string
  company: string
  companyUrl: string
  location: string
  year: string
  about: string
  skills: string[]
  createdAt: Date
  updatedAt: Date
}

const profileSchema = new Schema<IProfile>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    company: {
      type: String,
      required: true,
      trim: true,
    },
    companyUrl: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: String,
      required: true,
      trim: true,
    },
    about: {
      type: String,
      required: true,
      trim: true,
    },
    skills: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  },
)

export const Profile = model<IProfile>('Profile', profileSchema)
