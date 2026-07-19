import {
  hobbies as fallbackHobbies,
  profile as fallbackProfile,
  projects as fallbackProjects,
  skills as fallbackSkills,
  type Hobby,
  type Project,
} from '../data/content'

// Empty = same-origin Vite proxy (/api → backend :4000). Set VITE_API_URL to override.
const API_BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '') ?? ''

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

async function sleep(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms))
}

export type AuthUser = {
  id: string
  email: string
  name: string
  role: string
}

export type ContactMessage = {
  _id: string
  name: string
  email: string
  message: string
  status: string
  createdAt: string
}

const AUTH_TOKEN_KEY = 'portfolio_admin_token'

export function getAuthToken(): string | null {
  return localStorage.getItem(AUTH_TOKEN_KEY)
}

export function setAuthToken(token: string) {
  localStorage.setItem(AUTH_TOKEN_KEY, token)
}

export function clearAuthToken() {
  localStorage.removeItem(AUTH_TOKEN_KEY)
}

async function request<T>(
  path: string,
  init?: RequestInit & { auth?: boolean },
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...(init?.headers as Record<string, string> | undefined),
  }

  if (init?.auth) {
    const token = getAuthToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  const { auth: _auth, ...fetchInit } = init ?? {}

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...fetchInit,
    headers,
  })

  const payload = (await response.json()) as ApiSuccess<T> | ApiFailure

  if (!response.ok || !payload.success) {
    if (response.status === 401 && init?.auth) {
      clearAuthToken()
    }

    const message =
      'message' in payload && payload.message
        ? payload.message
        : `Request failed (${response.status})`
    throw new Error(message)
  }

  return payload.data
}

async function withRetry<T>(
  fn: () => Promise<T>,
  attempts = 4,
  delayMs = 350,
): Promise<T> {
  let lastError: unknown

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      return await fn()
    } catch (error) {
      lastError = error
      if (attempt < attempts - 1) {
        await sleep(delayMs * (attempt + 1))
      }
    }
  }

  throw lastError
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
  return withRetry(async () => {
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
  })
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

export async function loginAdmin(input: { email: string; password: string }) {
  const data = await request<{ user: AuthUser; token: string }>(
    '/api/auth/login',
    {
      method: 'POST',
      body: JSON.stringify(input),
    },
  )

  setAuthToken(data.token)
  return data
}

export async function fetchCurrentUser(): Promise<AuthUser> {
  return request<AuthUser>('/api/auth/me', { auth: true })
}

export async function fetchContactMessages(): Promise<ContactMessage[]> {
  return request<ContactMessage[]>('/api/contact', { auth: true })
}

export function logoutAdmin() {
  clearAuthToken()
}
