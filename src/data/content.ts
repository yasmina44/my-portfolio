export type Project = {
  title: string
  year: string
  role: string
  summary: string
  stack: string[]
}

export type Hobby = {
  title: string
  summary: string
}

export const profile = {
  name: 'Yasmin Ahmed',
  role: 'Frontend Developer',
  email: 'yasminhaji143@gmail.com',
  company: 'Luul Solutions',
  companyUrl: 'https://luulsolutions.com',
  location: 'London · Remote',
  year: '2025',
}

export const projects: Project[] = [
  {
    title: 'Hospital Care Console',
    year: '2025',
    role: 'Frontend Developer',
    summary:
      'A clear and practical interface for hospital staff to manage patient intake, ward status, and appointments with ease.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Luul Client Portal',
    year: '2025',
    role: 'Frontend Developer',
    summary:
      'A simple client portal where people can follow project progress, view files, and read updates in one place.',
    stack: ['React', 'TypeScript', 'REST API'],
  },
  {
    title: 'Commerce Experience Kit',
    year: '2025',
    role: 'UI Engineer',
    summary:
      'Reusable shopping UI patterns for product pages, cart, and checkout—built to work well on both mobile and desktop.',
    stack: ['React', 'Tailwind CSS', 'Vite'],
  },
  {
    title: 'Personal Portfolio',
    year: '2025',
    role: 'Frontend Developer',
    summary:
      'My personal website built with React, TypeScript, and Tailwind CSS to showcase projects, skills, and contact details.',
    stack: ['React', 'TypeScript', 'Vite'],
  },
  {
    title: 'Learning Dashboard',
    year: '2025',
    role: 'Frontend Developer',
    summary:
      'A clean study dashboard for tracking courses, weekly goals, and learning progress across devices.',
    stack: ['React', 'Tailwind CSS', 'State management'],
  },
]

export const hobbies: Hobby[] = [
  {
    title: 'UI Design',
    summary:
      'I enjoy exploring layouts, fonts, and interface ideas that I can use in real frontend projects.',
  },
  {
    title: 'Photography',
    summary:
      'I like taking portraits and city photos, especially in soft evening light with simple compositions.',
  },
  {
    title: 'Reading',
    summary:
      'I read books about design, personal growth, and stories that keep me curious beyond coding.',
  },
  {
    title: 'Walking & Travel',
    summary:
      'I love visiting new places, noticing small details, and taking walks to refresh my mind.',
  },
]

export const skills = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Vite',
  'Responsive Design',
  'Accessibility',
  'UI Systems',
  'REST APIs',
]
