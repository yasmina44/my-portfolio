import {
  hobbies as fallbackHobbies,
  profile as fallbackProfile,
  projects as fallbackProjects,
  skills as fallbackSkills,
  type Hobby,
  type Project,
} from '../data/content'

const API_BASE_URL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, '') || 'http://localhost:4000'

type ApiSuccess<T> = {
  success: true
  data: T
  message?: string
}

type ApiFailure = {
  success: false
  message: string
}

export type ProfileData = {
  name: string
  role: string
  email: string
  company: string
  companyUrl: string
  location: string
  year: string
  about: string
  skills: string[]
}

export type PortfolioData = {
  profile: ProfileData
  projects: Project[]
  hobbies: Hobby[]
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  const payload = (await response.json()) as ApiSuccess<T> | ApiFailure

  if (!response.ok || !payload.success) {
    const message =
      'message' in payload && payload.message
        ? payload.message
        : `Request failed (${response.status})`
    throw new Error(message)
  }

  return payload.data
}

export const fallbackPortfolio: PortfolioData = {
  profile: {
    ...fallbackProfile,
    skills: fallbackSkills,
  },
  projects: fallbackProjects,
  hobbies: fallbackHobbies,
}

function mapProject(project: Project & { stack?: string[] }): Project {
  return {
    title: project.title,
    year: project.year,
    role: project.role,
    summary: project.summary,
    stack: project.stack ?? [],
  }
}

function mapHobby(hobby: Hobby): Hobby {
  return {
    title: hobby.title,
    summary: hobby.summary,
  }
}

export async function fetchPortfolio(): Promise<PortfolioData> {
  const [profile, projects, hobbies] = await Promise.all([
    request<ProfileData>('/api/profile'),
    request<Array<Project & { stack?: string[] }>>('/api/projects'),
    request<Hobby[]>('/api/hobbies'),
  ])

  return {
    profile: {
      name: profile.name,
      role: profile.role,
      email: profile.email,
      company: profile.company,
      companyUrl: profile.companyUrl,
      location: profile.location,
      year: profile.year,
      about: profile.about,
      skills: profile.skills ?? [],
    },
    projects: projects.map(mapProject),
    hobbies: hobbies.map(mapHobby),
  }
}

export async function sendContactMessage(input: {
  name: string
  email: string
  message: string
}) {
  return request<{
    name: string
    email: string
    message: string
    status: string
  }>('/api/contact', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}
